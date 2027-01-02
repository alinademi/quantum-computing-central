// The two questions of every lesson, from its answer and its myth. The claim is kept as written. Built only from the lesson's own title, answer and myth.
export interface Qa { q: string; a: string }

const need = (s: string, what: string) => { if (!s.trim()) throw new Error(`faq: ${what} is empty`); return s; };

export function lessonFaq(name: string, answer: string, myth: { claim: string; truth: string }): Qa[] {
  return [
    // A title may bring its own article: "The measurement problem", "A short history".
    { q: `What does the ${need(name, 'lesson title').replace(/^(the|an?) /i, '')} lesson teach?`, a: need(answer, 'answer') },
    { q: `Is this true? ${need(myth.claim, 'myth claim').trim()}`, a: need(myth.truth, 'myth truth') },
  ];
}

// The /faq/ page, by group. A sentence about the site says only what a reader can check. A sentence about science must be right for a physicist.
const repo = 'https://github.com/alinademi/quantum-computing-central';
export interface SiteQa extends Qa { link?: { text: string; href: string } }
export interface FaqGroup { name: string; items: SiteQa[] }
export const faqGroups: FaqGroup[] = [
  { name: 'Starting out', items: [
    {
      q: 'Do I need to know math first?',
      a: 'No. The Overview level explains each lesson in plain words and small drawings, without formulas. To go further you need vectors and matrices, and the Math warm-up path teaches them from the start.',
      link: { text: 'vectors', href: '/learn/vectors/' },
    },
    {
      q: 'Do I need to know physics?',
      a: 'No. You can learn a qubit as a short list of numbers with rules for changing it. The lessons teach those rules on the way, so you can start without a physics course.',
      link: { text: 'qubit', href: '/learn/qubit/' },
    },
    {
      q: 'Do I need to know how to code?',
      a: 'No. The lessons and labs work in your browser, and you can learn the ideas without writing any code.',
    },
    {
      q: 'Where do I start?',
      a: 'Press Start here in the menu at the top of the page. It opens the first lesson of the First steps path, which is about random bits. That path then leads you, lesson by lesson, up to entanglement.',
      link: { text: 'Start here', href: '/learn/probabilistic-bits/' },
    },
    {
      q: 'What are the three reading levels?',
      a: 'Each lesson is told three ways: Overview, Core and Deep dive. Overview uses plain words. Core adds an example with small numbers, and Deep dive gives the exact definitions and formulas. You can switch at any time, and your browser remembers your choice.',
    },
    {
      q: 'How long does it take to learn?',
      a: 'There is no set time, since you read at your own speed and choose how deep to go. The site does not save which lessons you finished, so note where you stopped. The First steps path makes a good first goal.',
    },
    {
      q: 'Can I use it on a phone?',
      a: 'Yes. The pages are made to fit a phone screen, and the labs work by touch. There is no app to install.',
    },
    {
      q: 'Can I use it in class?',
      a: 'Yes. It is free and has no accounts, so students can open a lesson right away. You may copy and adapt the lesson text and drawings under CC BY 4.0 if you give credit, link the license and say what you changed. The licenses page says what is not covered.',
      link: { text: 'licenses page', href: `${repo}/blob/main/LICENSES.md` },
    },
  ] },
  { name: 'How quantum computers work', items: [
    {
      q: 'What is a quantum computer?',
      a: 'It is a computer that stores information in qubits and changes them with quantum gates. At the end it measures the qubits and gets ordinary 0s and 1s. For some kinds of problems this takes far fewer steps than any known ordinary method.',
      link: { text: 'quantum gates', href: '/learn/gates/' },
    },
    {
      q: 'What is a qubit?',
      a: 'A qubit is the quantum version of a bit. Read it the usual way and you get 0 or 1. Before that, in its simplest kind of state, it is described by two numbers called amplitudes, which set the chances of each result.',
      link: { text: 'qubit', href: '/learn/qubit/' },
    },
    {
      q: 'What is superposition?',
      a: 'A superposition is a qubit state with two amplitudes, one for 0 and one for 1, where neither is zero. Measure it as 0 or 1 and you get just one of them, by chance. Amplitudes can be negative, so they can cancel each other, which ordinary chances never do.',
      link: { text: 'superposition', href: '/learn/superposition/' },
    },
    {
      q: 'What is entanglement?',
      a: 'Two qubits are entangled when their shared state cannot be written as one state for each qubit, or as a chance mix of such pairs. With ideal qubits, a certain entangled pair gives matching results every time when you read both qubits, and also when each qubit goes through a Hadamard gate first. No pair without entanglement matches every time in both tests.',
      link: { text: 'entangled', href: '/learn/entanglement/' },
    },
    {
      q: 'Why are some quantum computers kept so cold?',
      a: 'Heat can disturb a qubit. Many machines use superconducting circuits, which carry current with no resistance, and run them at about 0.02 degrees above absolute zero so that heat almost never knocks them out of their lowest state. Some other designs use single charged atoms cooled by lasers, and the trap around them can stay at room temperature.',
    },
    {
      q: 'Why do quantum computers make mistakes?',
      a: 'Qubits are easily disturbed by the world around them, and the gates that act on them are not perfect. The small errors add up, so a long program can end with a wrong result. Error correction spreads the information over many qubits, so that errors can be found and fixed.',
    },
    {
      q: 'Who has a quantum computer?',
      a: 'Companies and research labs build and run them. Today’s machines still make errors, and they are far too small for big jobs such as breaking the encryption used on the web.',
    },
    {
      q: 'Can I try a real quantum computer?',
      a: 'Yes. You can send small programs over the internet to a real quantum computer, and there is free access with a time limit after you sign up with the company that runs it. The labs on this site do not use real hardware, but you can learn to read a quantum circuit here first.',
      link: { text: 'quantum circuit', href: '/learn/circuits/' },
    },
  ] },
  { name: 'Myths and news', items: [
    {
      q: 'Is a quantum computer faster at everything?',
      a: 'No. Quantum methods beat the best known ordinary ones only for some kinds of problems, such as finding the prime factors of a huge number or simulating molecules. For most everyday jobs no speedup is known, and a quantum computer that fixes its own errors is expected to take each step far more slowly than an ordinary chip.',
    },
    {
      q: 'Does a quantum computer try all answers at once?',
      a: 'No. It can hold an amplitude for every possible answer, but a measurement gives only one of them, by chance. A good quantum program uses interference to make the amplitudes of wrong answers cancel, so that a right one comes out more often. Large speedups need a problem with the right structure.',
      link: { text: 'interference', href: '/learn/interference/' },
    },
    {
      q: 'Can a quantum computer break my passwords?',
      a: 'Not today. A much larger, error-corrected quantum computer than any built so far could break RSA and other public-key methods that protect much of the internet. Guessing a password is a different job: the best known quantum search needs about as many tries as the square root of the number of possible passwords, which is still huge for a long random one.',
      link: { text: 'public-key', href: '/learn/crypto-basics/' },
    },
    {
      q: 'Can a quantum computer break Bitcoin?',
      a: 'Not with today’s machines. A large error-corrected quantum computer could use Shor’s algorithm to work out the private key behind a Bitcoin public key, and so spend the coins it guards. Mining is under far less threat, and developers are drafting changes to protect coins.',
      link: { text: 'public key', href: '/learn/crypto-basics/' },
    },
    {
      q: 'Can entanglement send a message faster than light?',
      a: 'No. Whatever you do to your half of an entangled pair, the chances of each result on the other half stay the same. The link shows up only when the two sides compare their results over an ordinary line, which is no faster than light.',
      link: { text: 'entangled pair', href: '/learn/bell-test/' },
    },
    {
      q: 'Will a quantum computer replace my laptop?',
      a: 'No. A quantum computer is a special tool for some kinds of problems, and ordinary computers are needed to run it. Even a large one that fixes its own errors is expected to take data in and out far more slowly than an ordinary chip, so your laptop stays the right machine for everyday work.',
    },
    {
      q: 'Will quantum computers make AI better?',
      a: 'Nobody knows yet. There are quantum methods for some of the math in machine learning, but loading big data into a quantum computer is hard. Some promised huge speedups also turned out much smaller once better ordinary methods were found.',
    },
    {
      q: 'What does quantum advantage mean?',
      a: 'It usually means that a quantum computer has done a task that is out of reach for ordinary computers, as far as anyone knows at the time. The first such claim, in 2019, used a task built for the test, with no practical use. Better methods for ordinary computers later did that task far faster than first estimated.',
    },
    {
      q: 'What is a logical qubit?',
      a: 'It is one qubit of information spread over many physical qubits, the real ones in the hardware, with an error-correcting code. The machine keeps checking the group for errors without reading the stored information. With the right kind of code and good enough physical qubits, a bigger group makes fewer mistakes.',
    },
    {
      q: 'What is post-quantum cryptography?',
      a: 'It means public-key methods for setting up secret keys and signing messages that run on ordinary computers and are designed to hold up against quantum computers too. The US standards agency NIST published its first three standards for it in 2024. It is different from quantum key distribution, which needs quantum hardware.',
      link: { text: 'quantum key distribution', href: '/learn/qkd/' },
    },
  ] },
  { name: 'This site', items: [
    {
      q: 'Is Quantum Computing Central free?',
      a: 'Yes. It is free and has no accounts. It saves the reading level and the light or dark mode you choose, only in your browser. Cloudflare, which serves the site, counts page visits and measures loading speed for us, without cookies. Only if you sign up for the newsletter do we keep your email address.',
    },
    {
      q: 'Who writes and checks the lessons?',
      a: 'We write and check the lessons. We do not accept pull requests from outside the project. Anyone can report a mistake.',
    },
    {
      q: 'How are the lessons checked?',
      a: 'Every lab says what it is, for example an exact simulation, ideal odds or a math calculation. Reading links are free, need no login and open at the cited part. Each change to the site runs automatic tests before it goes live.',
    },
    {
      q: 'How do I report a mistake?',
      a: 'Use the issue forms on GitHub. There is one for a science mistake and one for a bug. A report needs the exact words, where they are, and a source at the exact place or a proof. We check each report against the source and the proof. We do not promise a fix.',
      link: { text: 'issue forms', href: `${repo}/issues/new/choose` },
    },
    {
      q: 'What are the licenses?',
      a: 'Code is under the MIT license. Written content and the drawings in the lessons are under CC BY 4.0. The logo, the share picture and the home page pictures are not under an open license. The libraries we install keep their own terms. The licenses page lists the paths.',
      link: { text: 'licenses page', href: `${repo}/blob/main/LICENSES.md` },
    },
  ] },
];
// The same questions as one list, for the FAQPage data and the search index.
export const siteFaq: SiteQa[] = faqGroups.flatMap((g) => g.items);
