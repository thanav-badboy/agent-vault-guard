# SUBMISSION.md — Submission Guide

**Repository:** https://github.com/thanav-badboy/agent-vault-guard
**Submitted by:** Thanav PS (@thanav-badboy)
**Event and track:** hack-mas Hackathon, December 2026. Track: _not chosen yet_
**Demo video:** recorded, 2:45. _Link not available yet_

Items marked _not chosen yet_, _not available yet_ or _not run_ are open. Fill them in only with real information. Do not present the original project's work or transactions as your own results.

---

## 1. Origin and what I changed

**Origin:** Agent Vault Guard is based on [IntentGuard](https://github.com/yashas0907/intentguard), an open-source project originally created by another developer and used under the MIT License. The original Solana program, backend, frontend, Devnet deployment and proof transactions are their work. I maintain this repository and made the changes below.

**What I changed:**

- **Name and branding:** renamed the app, packages and docs to Agent Vault Guard, and labeled the website's evidence section as the original project's deployment.
- **Proposal review:** the app keeps approval disabled until the hash check finishes, and if the backend record doesn't match the on-chain hash. The original request loads reliably, and only for its own vault and proposal.
- **Transaction status:** the app separates confirmed failures from uncertain outcomes, and shows each notice only with the proposal it belongs to.
- **Documentation:** rewrote this guide and `PROJECT_STATE.md` for the current setup.

**What I did not change:** the Solana program, its tests, its interface files (IDL) and its Devnet deployment.

No new product features or separate program deployment have been added so far.

**Before submitting:** check that the event allows existing open-source code, and name the original project to the organizers.

## 2. Project description

This describes the whole project. The core design and implementation come from the original project.

**Tagline:** Human control for autonomous money.

**The problem:** giving an AI agent a wallet key means that one prompt injection can drain the wallet.

**What Agent Vault Guard does:**

1. The owner creates a vault with one authorized agent, one approved recipient and a per-payment SOL limit.
2. The owner types a request in plain English, and Gemini Flash turns it into a structured payment intent.
3. The agent signs `propose_payment`. The Solana program checks the agent, recipient, limit and balance. No funds move.
4. The owner reviews the proposal and approves it in Phantom.
5. The program checks the policy again, then releases the SOL. Requests that break the policy are rejected on-chain.

**Built with:** Rust, Anchor 1.1.2, Solana Devnet, React 18, Vite, TypeScript, Tailwind CSS, Phantom, Node.js, Express and Google Gemini Flash.

## 3. My Devnet results

No vault or payment has been run on Devnet in this setup, so no results are available. Add a result only after its transaction appears on Solana Explorer.

| Item | Value |
| :--- | :--- |
| Program ID used | `HUcVUeiiuJhTmzDzJDEgJ7tkejGmmKFTapaXvLVvkjcE` (the original developer's deployment). |
| Agent | `SRPY36ibRd2JCYJkMwzxt5tAZr6gCR3hatgkF4TMtCh` |
| Vault | _Not run_ |
| Valid payment proposed | _Not run_ |
| Payment approved in Phantom | _Not run_ |
| Over-limit request rejected | _Not run_ |

The transactions in the README and `docs/devnet-proof.json` are the original developer's, not results from this setup.

## 4. Demo video (2:45)

The video shows the website's own illustrations and public GitHub pages. It shows no live Devnet transactions, and labels its diagrams as illustrations.

| Time | Shows |
| :--- | :--- |
| 0:00 - 0:40 | Landing page, the risk, and how the agent's and owner's jobs are separated |
| 0:40 - 1:14 | Illustrated valid request, then an over-limit prompt injection |
| 1:14 - 1:50 | The program's checks and rules, including the upgrade authority and the lack of a daily total |
| 1:50 - 2:19 | The frontend corrections, tested with a simulated wallet. The real Phantom flow is stated as not verified |
| 2:19 - 2:45 | Credit to the original developer's open-source project, then the closing |

## 5. Checklist

- [x] Public repository with README, license and origin note
- [x] `.env` and the agent keypair ignored by Git
- [x] Agent wallet funded on Devnet
- [x] Gemini configured, with one successful parser request
- [ ] Full owner flow run in Phantom, with transactions added to section 3
- [x] My modifications so far listed in section 1
- [ ] Any new features of my own built and listed in section 1
- [ ] Event rules on existing code checked
- [x] Demo video recorded
- [ ] Demo video uploaded and linked
