---
title: What do the new NIST encryption standards change?
description: They replace the two parts of internet security that a large quantum computer can break, which are agreeing on a key and signing. The method that scrambles the data itself, such as AES, stays.
date: 2027-01-01
author: Quantum Computing Central
---

Two jobs change. The first is how two computers agree on a secret key over an open network. The second is how one of them proves who it is, with a digital signature. In August 2024 NIST, the US standards institute, published three standards for these two jobs.

The new methods run on ordinary phones and servers. You do not need a quantum computer to use them. The method that scrambles the data itself, such as AES, stays.

## Why these two jobs

Today both jobs mostly rest on two families of maths, called RSA and elliptic curves. A large quantum computer that corrects its own errors could break both with [Shor's algorithm](https://arxiv.org/abs/quant-ph/9508027). No machine that large has been built.

The new methods rest on other maths, which has no known quantum shortcut of that kind.

| Standard | Name | Job |
|---|---|---|
| [FIPS 203](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf) | ML-KEM | agreeing on a key |
| [FIPS 204](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf) | ML-DSA | signing |
| [FIPS 205](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf) | SLH-DSA | signing |

ML-KEM and ML-DSA rest on problems about lattices, which are regular grids of points with many dimensions. SLH-DSA is built from hash functions, the same kind of tool that already checks whether a downloaded file arrived unchanged.

## What happens when your browser opens a website

Before any page arrives, your browser and the site agree on a key. A common older method is called X25519. Each side sends the other [32 bytes](https://www.rfc-editor.org/rfc/rfc7748.html#section-6.1), the space that 32 letters of plain English text take.

With ML-KEM at its middle size, your browser sends 1,184 bytes and the site sends back 1,088 bytes ([FIPS 203, Table 3](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf#page=48)). That is 2,272 bytes in place of 64, about 35 times as much. It is still only a little over 2 kilobytes.

Recent browsers and many sites now run the old and new methods together and mix both results into one key. This is called a hybrid. It is designed so that the key stays safe as long as one of the two methods holds.

You may already be using it. The network company Cloudflare [reported in October 2025](https://blog.cloudflare.com/pq-2025/) that more than half of the traffic from people to its network used such a key. That is the company's own measurement of its own network. The same report found that only 3.7% of the website servers behind its network could do the same.

Signatures grow more. These are the sizes of one signature.

| Method | Signature size |
|---|---|
| Ed25519, an elliptic curve method | 64 bytes |
| ML-DSA, smallest size | 2,420 bytes |
| SLH-DSA, smallest size | 7,856 bytes |

The sources are [RFC 8032](https://www.rfc-editor.org/rfc/rfc8032.html#section-5.1.6), [FIPS 204](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf#page=26) and [FIPS 205](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf#page=53). A website sends several signatures to prove who it is, so large ones add a lot of data to the start of a connection. The same Cloudflare report said that moving the signatures of the web was much further behind than moving the keys.

## What does not change

Scrambled files and most web traffic use methods with one shared secret key, such as AES. NIST says these are [much less exposed](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=25) to known quantum attacks, and it plans no move away from them as part of this change. A few older, weaker settings are due to be dropped in 2030, and they should be replaced on the way.

These standards are not quantum cryptography. That is a different idea, which uses quantum hardware to share keys, and you can try its best-known method in the [BB84](/learn/bb84/) lesson.

Nobody has proved that the new problems are hard. NIST's own wording is that ML-KEM is [believed to be secure](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf#page=3), even against an attacker with a quantum computer. NIST will check the standard again every five years. A program can also follow the standard and still be insecure, for example by letting a secret key leak.

Switching also does not protect what has already been sent. Someone can record encrypted traffic today, keep it, and open it years later with a machine that does not exist yet. This is called "harvest now, decrypt later". It is one of the main reasons to move the key agreement before such a machine is near.

## The dates in NIST's plan

In October 2026 NIST published the final version of [its plan for the move](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf). It covers RSA, elliptic curve methods and the older Diffie-Hellman method.

| When | What happens to the old methods |
|---|---|
| After 2030 | Deprecated. They may still be used, with an accepted security risk. |
| After 2035 | Disallowed under NIST standards and guidelines. |

US federal agencies have tighter dates for their most sensitive systems. Key agreement has to be moved by the end of 2030, and signatures by the end of 2031. These dates are for US government systems.

NIST also notes that in the past, going from a new standard to full use [has taken 10 to 20 years](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=8).

## What has been added since 2024

This list was checked in January 2027. In March 2025 NIST picked [a second key method called HQC](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption), which is built on error-correcting codes in place of lattices. It is meant as a backup for ML-KEM. Its standard is still being written, and NIST has said it expects to finish it in 2027. One more signature standard, based on a method called Falcon, is also on the way.

The pages for [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final) and [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) carry notes that some issues will be corrected in a later version. Check those pages and their lists of corrections before you write code from the documents.

If you look after software, a useful first step is to list where it uses RSA or elliptic curves. Start with the data that has to stay secret the longest.

To see how two people can share a secret while anyone can read their messages, open the [Crypto basics](/learn/crypto-basics/) lesson next.
