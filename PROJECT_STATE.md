# PROJECT_STATE.md — Verified State

**Repository:** https://github.com/thanav-badboy/agent-vault-guard
**Maintainer:** Thanav PS (@thanav-badboy)
**Last updated:** December 31, 2026
**Status:** Runs locally against Solana Devnet. The frontend and backend start and the agent wallet is funded. Gemini is configured, and one parser request succeeded. No vault or payment has been tested in this setup.

Only verified facts belong here. Anything not yet done is marked as such.

---

## 1. Origin

This repository is a copy of IntentGuard, an open-source project originally created by another developer and used under the MIT License. The original developer wrote the application code, deployed the Devnet program and ran the transactions in the README and `docs/devnet-proof.json`.

Changes made in this repository so far: repository links, maintainer and license notices, and the two status documents (`PROJECT_STATE.md` and `docs/SUBMISSION.md`).

## 2. Environment (Windows 11)

| Tool | Status |
| :--- | :--- |
| Node / npm | 24.11.1 / 11.6.2 |
| Rust, Solana CLI, Anchor CLI | Not installed, so the program can't be built, tested or deployed here yet |

## 3. Identifiers

| Item | Value | Status |
| :--- | :--- | :--- |
| Agent (this setup) | `SRPY36ibRd2JCYJkMwzxt5tAZr6gCR3hatgkF4TMtCh` | Created December 31, 2026. Holds 2 Devnet SOL, confirmed directly from the Devnet RPC |
| Program ID | `HUcVUeiiuJhTmzDzJDEgJ7tkejGmmKFTapaXvLVvkjcE` | The original developer's Devnet deployment. They hold the upgrade authority |
| Own program deployment | _None_ | Not yet deployed |
| Own vault | _None_ | Not yet created |

## 4. Verified on December 31, 2026

| Check | Result |
| :--- | :--- |
| Frontend typecheck and production build | Pass, with a warning that the main JS file is over 500 kB |
| Backend typecheck | Pass |
| Backend validation and intent-hash tests | 9 of 9 pass |
| Backend startup | Starts, and confirms that the network is Devnet |
| Frontend to backend connection | `/api/agent/status` returns 200 with the agent address and balance |
| Invalid vault address | Rejected off-chain with `INVALID_VAULT` |
| Gemini | Configuration detected, and one parser request completed successfully. No proposal was sent |
| Landing page evidence section | Reads the original developer's transactions live from Devnet |

## 5. Not yet verified in this setup

- [ ] Phantom connection and vault creation
- [ ] Deposit, proposal, approval and payment
- [ ] Over-limit request rejected on-chain
- [ ] Program tests (`anchor test --validator legacy`)
- [ ] Own program deployment

## 6. My Devnet results

Add a row only after the transaction appears on Solana Explorer.

| Step | Date | Result | Transaction |
| :--- | :--- | :--- | :--- |
| Create vault | _TODO_ | _Not run_ | _TODO_ |
| Deposit SOL | _TODO_ | _Not run_ | _TODO_ |
| Agent proposes a valid payment | _TODO_ | _Not run_ | _TODO_ |
| Owner approves in Phantom | _TODO_ | _Not run_ | _TODO_ |
| Over-limit request rejected | _TODO_ | _Not run_ | _TODO_ |

## 7. Known issues

- **Lockfiles:** `npm ci` fails on npm 11.6.2 because both lockfiles are missing the optional `node-gyp-build` entry. `npm install` works, and adds it.
- **Dependency warnings:** `npm audit` reports 20 issues in the frontend (2 critical, in `vite` and `cross-spawn`) and 8 in the backend (none critical). Update before any public deployment.
- **Gemini quota:** the free tier's daily request limit can interrupt testing. Check the current limit in Google AI Studio.

For security limitations, see `docs/SECURITY.md`.
