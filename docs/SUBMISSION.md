# SUBMISSION.md — Submission Guide

**Repository:** https://github.com/thanav-badboy/agent-vault-guard
**Submitted by:** Thanav PS (@thanav-badboy)
**Event and track:** _TODO_
**Demo video:** _TODO: add link_

Replace each _TODO_ with real information. Do not present the original project's work or transactions as your own results.

---

## 1. Origin and what I added

**Origin:** this repository is a copy of IntentGuard, an open-source project originally created by another developer and used under the MIT License. The original code, Devnet deployment and proof transactions are their work.

**What I added:**

- _TODO: list your own features, fixes or deployment. So far this repository only changes links, notices and status documents._

**Before submitting:** check that the event allows existing open-source code, and name the original project to the organizers.

## 2. Project description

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

Fill this in from your own runs, and link each transaction on Solana Explorer.

| Item | Value |
| :--- | :--- |
| Program ID used | `HUcVUeiiuJhTmzDzJDEgJ7tkejGmmKFTapaXvLVvkjcE` (the original developer's deployment). _TODO: replace if you deploy your own_ |
| Agent | `SRPY36ibRd2JCYJkMwzxt5tAZr6gCR3hatgkF4TMtCh` |
| Vault | _TODO_ |
| Valid payment proposed | _TODO_ |
| Payment approved in Phantom | _TODO_ |
| Over-limit request rejected | _TODO_ |

The transactions in the README and `docs/devnet-proof.json` are the original developer's, not results from this setup.

## 4. Demo video plan (about 2 minutes)

Record this only after the flow works live. Show only real Devnet activity.

| Time | Show | Say |
| :--- | :--- | :--- |
| 0:00 - 0:15 | Landing page | The problem, and that this builds on the open-source IntentGuard project |
| 0:15 - 0:35 | Your vault and its policy | One agent, one recipient and a payment limit, all stored on-chain |
| 0:35 - 1:05 | A valid request and the review card | The agent proposes, and no funds have moved |
| 1:05 - 1:25 | Phantom approval and Explorer | Only the owner's signature releases funds |
| 1:25 - 1:45 | An over-limit request | The program rejects it on-chain |
| 1:45 - 2:00 | _TODO: your own additions_ | What you built and what comes next |

**Before recording:**

1. Start the backend with `cd backend && npm run dev`, and the frontend with `cd frontend && npm run dev`.
2. Set Phantom to Devnet, and check that the owner and agent wallets have Devnet SOL.
3. Clear any pending proposal.
4. Keep `.env`, keypair files and API keys off the screen.

## 5. Checklist

- [x] Public repository with README, license and origin note
- [x] `.env` and the agent keypair ignored by Git
- [x] Agent wallet funded on Devnet
- [x] Gemini configured, with one successful parser request
- [ ] Full owner flow run in Phantom, with transactions added to section 3
- [ ] My own additions built and listed in section 1
- [ ] Event rules on existing code checked
- [ ] Demo video recorded and linked
