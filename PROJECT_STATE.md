# PROJECT_STATE.md — Verified State

**Repository:** https://github.com/thanav-badboy/agent-vault-guard
**Maintainer:** Thanav PS (@thanav-badboy)
**Last updated:** December 31, 2026
**Status:** Runs locally against Solana Devnet. The frontend and backend start and the agent wallet is funded. Gemini is configured, and one parser request succeeded. No vault or payment has been tested in this setup.

Only verified facts belong here. Anything not yet done is marked as such.

---

## 1. Origin

Agent Vault Guard is based on [IntentGuard](https://github.com/yashas0907/intentguard), an open-source project originally created by another developer and used under the MIT License. This repository started as a copy of it and is maintained by Thanav PS.

**Original work, by the original developer:**

- The Solana program, its tests and its interface files (IDL)
- The Devnet program deployment
- The backend agent service and the original frontend
- The transactions in the README and `docs/devnet-proof.json`, and the console screenshots

**Later modifications in this repository, by Thanav PS:**

| Commit | Change |
| :--- | :--- |
| `425bebf` | First commit: a copy of the original project, with updated repository links, maintainer and license notices |
| `cca6deb` | Renamed the app, packages and docs to Agent Vault Guard. Labeled the website's evidence section as the original project's deployment. Rewrote the two status documents, and extended `.gitignore` |
| `ef5d9f8` | Corrected the proposal review and transaction status behavior in seven frontend files |

**What `ef5d9f8` corrected:**

- The hash indicator now says that the backend record matches the on-chain hash. It doesn't independently verify the request text.
- Approval stays disabled in the app until the hash check finishes, and if the hashes don't match.
- The original request loads reliably, and is shown only for its own vault and proposal.
- Late responses from an earlier proposal are ignored.
- If a transaction's outcome can't be confirmed, the app says so and advises checking activity before retrying.
- Transaction notices name their proposal, and clear when a newer one begins.

These are changes to the app's screens and wording. The Solana program, its tests, the IDL and the way transactions are built, signed and sent are unchanged from the original. They keep the `intentguard` name because it identifies the deployed program.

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
| Review and status corrections (`ef5d9f8`) | 38 of 38 temporary browser checks pass, using a simulated wallet, network and backend. The checks are not in this repository |
| Landing page evidence section | Reads the original developer's transactions live from Devnet |

## 5. Not yet verified in this setup

- [ ] Review and status corrections with a real Phantom wallet and proposal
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
