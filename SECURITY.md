# Security policy

## Reporting a problem

Please report security problems privately through GitHub: **Security > Report a vulnerability** on this repository. Do not open a public issue. Tramaloom is maintained by one person; reports are answered as soon as possible.

## In scope

- The script sandbox: code in a script layer reaching the studio's storage, the network, or another script's results (`apps/studio/public/sandbox.html`, `apps/studio/src/sandbox/`).
- The consent prompt: code from a share link, file or imported Library entry running without the person's approval.
- Share links, `.tramaloom.json` files and Library imports: input that crashes, hangs or misleads the studio.
- Mint exports: an exported `index.html` that can reach the network, or runs code it should not.

## Out of scope

- Pieces that are slow to draw because of heavy settings (the studio warns about them).
- Problems that need a browser older than the ones listed under "Good to know" in the README.

Only the latest version, the one live at [tramaloom.com](https://tramaloom.com), is supported.
