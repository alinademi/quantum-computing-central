#!/usr/bin/env python3
"""Run the programs the circuit-languages lab emits on the official SDKs (issue #6).

Simulators only. Exits 1 on any mismatch. See ../batch-07-sdk-6-2026-12-22.md.
"""
import hashlib
import importlib.metadata
import itertools
import json
import math
import os
import platform
import subprocess
import sys
from pathlib import Path

os.environ["QDK_PYTHON_TELEMETRY"] = "none"

import cirq
import numpy as np
import openqasm3
from qdk import openqasm as qdk_openqasm
from qdk import qsharp
from qiskit import qasm3
from qiskit.primitives import StatevectorSampler
from qiskit.quantum_info import Statevector
from qiskit.qasm3 import QASM3ImporterError

REPO = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parents[3]
SEED, SHOTS, TOL = 6, 256, 1e-9
BITS = ["00", "01", "10", "11"]  # always q0 first
LANGUAGES = ["OpenQASM 3", "Qiskit (Python)", "Cirq (Python)", "Q#"]

# ---- cases: written here, not read from the sim ----
H0, H1, X0, X1, Z0, Z1 = [(g, (w,)) for g in "HXZ" for w in (0, 1)]
C01, C10 = ("CNOT", (0, 1)), ("CNOT", (1, 0))
GATES = [H0, H1, X0, X1, Z0, Z1, C01, C10]
PRESETS = {"Bell pair": [H0, C01], "CNOT before H": [C01, H0], "X on q0": [X0], "X on q1": [X1]}
LONG = [
    [H0, C01, Z1, H1, C10, X0, H0, Z0, C01, H1, X1, H0],
    [X0, H1, C10, Z0, H0, C01, X1, H1, C10, Z1, H0, H1],
    [H0, H1, Z0, C01, H0, H1, C10, X1, Z1, H1, C01, H0],
    GATES + [H0, C10, H1, X0],
]


def cases():
    for language in LANGUAGES:
        for name, ops in PRESETS.items():
            yield {"group": "preset", "language": language, "label": name, "ops": ops, "preset": name}
        for n in (0, 1, 2):
            for ops in itertools.product(GATES, repeat=n):
                yield {"group": "0-2 gates", "language": language, "label": str(ops), "ops": list(ops)}
        for i, ops in enumerate(LONG):
            yield {"group": "12 gates", "language": language, "label": "long %d" % i, "ops": ops}
        yield {"group": "code template", "language": language, "label": "code[language]",
               "ops": [H0, C01], "template": True}


# ---- emit: node imports the sim and renders the text ----
EMIT = """
const dir = process.argv[1] + '/src/lib/sims/';
const s = await import(dir + 'circuit-languages.ts');
const g = await import(dir + 'gate-lab.ts');
let text = '';
for await (const chunk of process.stdin) text += chunk;
console.log(JSON.stringify(JSON.parse(text).map(c => {
  const ops = c.preset ? s.programOps(c.preset)
    : c.ops.map(([name, w]) => name === 'CNOT' ? g.cx(w[0], w[1]) : g.gate(name, w[0]));
  return {
    program: c.template ? s.code[c.language] : s.renderCode(c.language, ops),
    lines: ops.map(o => s.gateStatement(c.language, o)).join('\\n'),
  };
})));
"""


def emit(items):
    out = subprocess.run(["node", "--input-type=module", "-e", EMIT, str(REPO)],
                         input=json.dumps(items), capture_output=True, text=True, check=True)
    return [{**c, **e} for c, e in zip(items, json.loads(out.stdout))]


# ---- prediction: hand rules on q0-first basis states ----
def predict(ops):
    state = {"00": 1.0}
    for name, wires in ops:
        new = {}
        for bits, amp in state.items():
            b, w = list(bits), wires[0]
            if name == "H":
                for out in "01":
                    sign = -1 if b[w] == "1" and out == "1" else 1
                    key = "".join(b[:w] + [out] + b[w + 1:])
                    new[key] = new.get(key, 0) + sign * amp / math.sqrt(2)
                continue
            if name == "Z":
                amp = -amp if b[w] == "1" else amp
            else:  # X, or CNOT when the control is 1
                target = w if name == "X" else wires[1]
                if name == "X" or b[w] == "1":
                    b[target] = "1" if b[target] == "0" else "0"
            key = "".join(b)
            new[key] = new.get(key, 0) + amp
        state = new
    return np.array([state.get(k, 0) for k in BITS], dtype=complex)


# ---- checks ----
def check_state(got, want, tool):
    got = np.asarray(got, dtype=complex)
    if got.shape != (4,) or np.max(np.abs(got - want)) > TOL:
        raise AssertionError("%s state %s, predicted %s" % (tool, np.round(got, 6), np.round(want, 6)))


def check_counts(counts, want, tool):
    """counts keys are q0 first."""
    if set(counts) - set(BITS) or sum(counts.values()) != SHOTS:
        raise AssertionError("%s bad counts %s" % (tool, counts))
    for bits, amp in zip(BITS, want):
        p, freq = abs(amp) ** 2, counts.get(bits, 0) / SHOTS
        p = 0.0 if p < TOL else 1.0 if p > 1 - TOL else p
        if abs(freq - p) > 5 * math.sqrt(p * (1 - p) / SHOTS):
            raise AssertionError("%s counts %s, predicted p(%s)=%.3f" % (tool, counts, bits, p))


def tally(rows):
    counts = {}
    for row in rows:
        counts[row] = counts.get(row, 0) + 1
    return dict(sorted(counts.items()))


# ---- tools ----
def qiskit_state(qc):
    # Line added after the program: drop the final measurements (returns a copy).
    state = Statevector.from_instruction(qc.remove_final_measurements(inplace=False)).data
    # Qiskit index is q1 q0; reorder to q0 first.
    return state[[0, 2, 1, 3]]


def qiskit_counts(qc):
    """Returns the counts exactly as Qiskit prints them (classical bit c1 c0)."""
    result = StatevectorSampler(seed=SEED).run([qc], shots=SHOTS).result()[0]
    return dict(sorted(result.data.c.get_counts().items()))


def qdk_counts(results):
    """Result pairs, first item is bit 0 (q0)."""
    for pair in results:
        if len(pair) != 2 or not all(isinstance(r, qsharp.Result) for r in pair):
            raise AssertionError("not a pair of Result values: %r" % (pair,))
    return tally("".join("1" if r == qsharp.Result.One else "0" for r in pair) for pair in results)


def run_openqasm(case, want, done):
    openqasm3.parse(case["program"])
    done("OpenQASM 3", "openqasm3 parser (syntax only)")
    qc = qasm3.loads(case["program"])
    check_state(qiskit_state(qc), want, "qasm3.loads")
    printed = qiskit_counts(qc)
    check_counts({k[::-1]: v for k, v in printed.items()}, want, "qasm3.loads sampler")
    done("OpenQASM 3", "qiskit_qasm3_import + Statevector (state)")
    done("OpenQASM 3", "qiskit_qasm3_import + StatevectorSampler (shots)")
    counts = qdk_counts(qdk_openqasm.run(case["program"], shots=SHOTS, seed=SEED))
    check_counts(counts, want, "qdk.openqasm")
    done("OpenQASM 3", "qdk.openqasm (shots)")
    return {"OpenQASM via qiskit": printed, "OpenQASM via qdk": counts}


def run_qiskit(case, want, done):
    scope = {}
    exec(case["program"], scope)  # the emitted text, unchanged
    qc = scope["qc"]
    check_state(qiskit_state(qc), want, "qiskit")
    done("Qiskit (Python)", "Statevector (state)")
    printed = qiskit_counts(qc)
    check_counts({k[::-1]: v for k, v in printed.items()}, want, "qiskit sampler")
    done("Qiskit (Python)", "StatevectorSampler (shots)")
    if "M" not in str(qc.draw()):
        raise AssertionError("qc.draw() shows no measurement")
    done("Qiskit (Python)", "qc.draw()")
    exported = qasm3.dumps(qc)
    openqasm3.parse(exported)
    again = qasm3.loads(exported)
    check_state(qiskit_state(again), want, "dumps then loads")
    check_counts(qdk_counts(qdk_openqasm.run(exported, shots=SHOTS, seed=SEED)), want, "dumps then qdk")
    done("Qiskit (Python)", "qasm3.dumps, then parse, loads, qdk run")
    return {"Qiskit": printed}


def run_cirq(case, want, done):
    scope = {}
    exec(case["program"], scope)  # the emitted text, unchanged
    circuit, a, b = scope["circuit"], scope["a"], scope["b"]
    state = circuit.final_state_vector(qubit_order=[a, b], ignore_terminal_measurements=True,
                                       dtype=np.complex128)
    check_state(state, want, "cirq")
    done("Cirq (Python)", "final_state_vector (state)")
    rows = cirq.Simulator(seed=SEED).run(circuit, repetitions=SHOTS).measurements["m"]
    counts = tally("".join(str(int(bit)) for bit in row) for row in rows)
    check_counts(counts, want, "cirq sampler")
    done("Cirq (Python)", "Simulator.run (shots)")
    if "M('m')" not in str(circuit):
        raise AssertionError("print(circuit) shows no measurement")
    done("Cirq (Python)", "print(circuit)")
    return {"Cirq": counts}


def run_qsharp(case, want, done):
    qsharp.init()
    qsharp.eval(case["program"])  # the emitted text, unchanged
    operation = "Bell()" if case.get("template") else "Example()"
    counts = qdk_counts(qsharp.run(operation, shots=SHOTS, seed=SEED))
    check_counts(counts, want, "qsharp.run")
    done("Q#", "qsharp.run of the emitted operation (shots)")
    # Derived check, NOT the emitted program: the operation measures and resets,
    # so its state cannot be read. Run only its gate lines and dump the state.
    qsharp.init()
    qsharp.eval("import Std.Intrinsic.*;\nuse q = Qubit[2];\n" + case["lines"])
    check_state(qsharp.dump_machine().as_dense_state(), want, "Q# gate lines")
    done("Q#", "derived: gate lines only + dump_machine (state)")
    return {"Q#": counts}


RUNNERS = dict(zip(LANGUAGES, [run_openqasm, run_qiskit, run_cirq, run_qsharp]))


def classical_control():
    """The engineer text line 'if (c[0] == 1) x q[1];', added after an emitted program."""
    extra = "\nif (c[0] == 1) x q[1];\nc = measure q;"
    items = [{"language": "OpenQASM 3", "label": name, "ops": ops} for name, ops in
             [("no gate", []), ("X on q0", [X0]), ("H on q0", [H0])]]
    # q0 stays; q1 is flipped exactly when the first result of q0 was 1.
    wants = [predict([]), predict([X0, X1]), predict([H0, C01])]
    failures = []
    for case, want in zip(emit(items), wants):
        try:
            program = case["program"] + extra
            openqasm3.parse(program)
            # Known importer limit, pinned here so a change is noticed. Official
            # OpenQASM examples compare one bit with 1 (teleport.qasm: if(c0==1)).
            try:
                qasm3.loads(program)
            except QASM3ImporterError as error:
                if "not 'bit == const int'" not in str(error):
                    raise
            else:
                raise AssertionError("qasm3.loads now accepts 'bit == int'; update this check")
            counts = qdk_counts(qdk_openqasm.run(program, shots=SHOTS, seed=SEED))
            check_counts(counts, want, "qdk.openqasm with if")
            print("  %-8s parser ok, qdk results (q0 first) %s, qiskit importer rejects 'bit == int'"
                  % (case["label"], counts))
        except Exception as error:
            failures.append(("classical control", "OpenQASM 3", case["label"], repr(error)))
            print("  %-8s FAIL" % case["label"])
    return failures


def main():
    print("Python %s, %s %s" % (platform.python_version(), platform.platform(), platform.machine()))
    print("node", subprocess.run(["node", "--version"], capture_output=True, text=True).stdout.strip())
    for name in ["openqasm3", "antlr4-python3-runtime", "qiskit", "qiskit-qasm3-import",
                 "cirq-core", "qdk", "numpy"]:
        print(name, importlib.metadata.version(name))
    print("seed %d, shots %d, state tolerance %g (no global phase removed), counts within 5 sigma"
          % (SEED, SHOTS, TOL))

    programs = emit(list(cases()))
    digest = hashlib.sha256("\0".join(c["program"] for c in programs).encode()).hexdigest()
    print("programs emitted: %d, sha256 of all: %s" % (len(programs), digest))

    table, failures, printed = {}, [], {}
    for case in programs:
        def done(language, check, group=case["group"]):
            key = (language, check, group)
            table[key] = table.get(key, 0) + 1
        try:
            counts = RUNNERS[case["language"]](case, predict(case["ops"]), done)
            if case["group"] == "preset":
                for tool, shown in counts.items():
                    printed[tool, case["label"]] = shown
        except Exception as error:
            failures.append((case["group"], case["language"], case["label"],
                             "%s: %s" % (type(error).__name__, str(error).strip()[:300])))

    groups = ["preset", "0-2 gates", "12 gates", "code template"]
    total = {(lang, g): sum(1 for c in programs if (c["language"], c["group"]) == (lang, g))
             for lang in LANGUAGES for g in groups}
    print("\npassed / cases")
    print("%-16s %-50s %s" % ("language", "check", "  ".join("%13s" % g for g in groups)))
    for language, check in dict.fromkeys((k[0], k[1]) for k in table):
        cells = ["%13s" % ("%d/%d" % (table.get((language, check, g), 0), total[language, g]))
                 for g in groups]
        print("%-16s %-50s %s" % (language, check, "  ".join(cells)))

    print("\npreset counts as each tool orders them (tools using qiskit print c1 c0; others q0 first)")
    for (tool, label), counts in sorted(printed.items()):
        print("  %-20s %-14s %s" % (tool, label, counts))

    print("\nclassical control (engineer text)")
    failures += classical_control()

    print("\nfailures: %d" % len(failures))
    for failure in failures[:40]:
        print("  FAIL", " | ".join(failure))
    print("RESULT:", "FAIL" if failures else "PASS")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
