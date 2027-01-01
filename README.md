# Quantum Computing Central

Free quantum computing lessons. Each lesson has a short answer, a myth to check and three reading levels. Many have a lab that runs in your browser.

**Site: https://quantumcomputingcentral.com**

## Run it on your computer

You need the Node.js version in `.nvmrc`.

```sh
npm ci
npm run dev
```

Other commands:

```sh
npm test            # math and simulation tests
npm run typecheck
npm run build       # the site, in dist/
npm run test:browser   # after a build; first: npx playwright install chromium webkit
```

## Report a mistake

Use the [issue forms](https://github.com/alinademi/quantum-computing-central/issues/new/choose). There is one for a science mistake and one for a bug.
See [CONTRIBUTING.md](CONTRIBUTING.md).

## Licenses

Code is under the [MIT license](LICENSE). Written content and the drawings in the lessons are under [CC BY 4.0](LICENSE-CONTENT.md).
The logo, the share picture and the home page pictures are not under an open license.
Paths are in [LICENSES.md](LICENSES.md).
