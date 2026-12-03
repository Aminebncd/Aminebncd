<h1 align="center">Mohamed Amine Bounachada</h1>

<p align="center">
  <strong>Backend-focused full-stack developer · PHP in production · Symfony in R&amp;D</strong><br>
  Strasbourg, France
</p>

<p align="center">
  <a href="https://aminebncd.netlify.app">Portfolio</a> ·
  <a href="https://bncd.dev">bncd.dev</a> ·
  <a href="https://www.linkedin.com/in/amine-bounachada">LinkedIn</a> ·
  <a href="mailto:amine@bncd.dev">Email</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="img/constellation-dark.svg">
    <img src="img/constellation-light.svg" width="100%" alt="Map of my projects, the problems they deal with and the technologies they use. Each link is a real usage.">
  </picture>
</p>

<p align="center"><sub>Every node is a real project, a problem it deals with, or a technology it uses. Generated from the data of my portfolio.</sub></p>

---

## About

I work on a **financial platform in production**: subscriptions, asset transactions, identity verification and KYC, regulatory documents and scheduled jobs, on a PHP codebase that has to keep running while it evolves.

What I like dealing with: **asynchronous integrations** that reply late or twice, **data consistency** under concurrent access, and **modernising legacy code** without breaking what already works.

On personal and R&D projects I build with **Symfony** (7/8, API Platform, Messenger), PostgreSQL and RabbitMQ, and Flutter when a product needs a mobile client. I use AI agents in a supervised workflow: tickets, implementation, then human review of every PR.

---

## A problem I solve at work

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/kyc-replay-dark.svg">
  <img src="img/kyc-replay-light.svg" width="100%" alt="Sequence diagram: an application sends a KYC analysis request with an idempotency key; the provider sends a running then a completed webhook, then replays the completed one; the application recognises it as already processed and does not write.">
</picture>

A KYC provider notifies the application through webhooks, with no guarantee of order or uniqueness. Each notification is handled under a lock, the case state is re-read, and an event that is repeated or older than the current state is acknowledged as *already processed*. The case never moves backwards. Data shown is fictitious.

More step-by-step demos (concurrent allocations, offline sync, agentic workflow) are on the [portfolio](https://aminebncd.netlify.app/projects).

---

## Work, without client names

| Area | What I did |
| --- | --- |
| Fund platform | Extended the asset-transaction workflow (counterparties, risk assessment, signature) and modernised legacy modules into controllers, services and repositories |
| Identity, KYC, AML | Reworked identity verification, integrated an external KYC analysis service (idempotency, webhooks under lock), built a daily batch AML screening with recovery |
| Documents | Scheduled exports to SharePoint through Microsoft Graph, monthly statements with failure recovery |
| Read API | Multi-tenant REST API with per-tenant Bearer keys (hashed secret, expiry, revocation) and a documented contract |
| E-commerce | Pricing indexed on precious-metal quotes, price held during checkout, accounting ERP exchanges |
| Member extranet | Membership fees from entry to e-signature, webhook callbacks, scheduled reminders |

---

## Projects

**[PassTheScent](https://aminebncd.netlify.app/projects#passthescent)** · peer-to-peer web marketplace, in development  
`Symfony` `Twig` `Tailwind CSS` `Docker`  
Built solo, with planning and development agents on dedicated branches and every PR reviewed by me. *Private repository.*

**[SyndicateSync](https://aminebncd.netlify.app/projects#syndicatesync)** · B2B fintech proof of concept  
`Symfony 8` `API Platform` `PostgreSQL` `RabbitMQ` `Docker` `React`  
Syndicated loans: multi-tenancy, transactional integrity, row locks against concurrent allocations. *Private repository, demo on the portfolio.*

**[MuscleMind V2](https://aminebncd.netlify.app/projects#musclemind-v2)** · web and mobile workout tracker  
`Symfony` `MySQL` `Vue 3` `TypeScript` `Flutter` `SQLite`  
Offline-first: local queue, idempotent synchronisation, multi-client tests. *Private repository; [V1 is public](https://github.com/Aminebncd/muscleMind).*

**[Gemini AI Bridge for Blender](https://github.com/Aminebncd/GeminiAIBridgeForBlender)** · AI experiment  
`Python` `Gemini API`  
Blender add-on giving contextual help from the Gemini API inside the tool.

---

## Stack

**Backend** · PHP 7.4–8.4 · Symfony 7/8 · Doctrine ORM · API Platform · Messenger · REST · OpenAPI · webhooks  
**Data** · MySQL · MariaDB · PostgreSQL · transactions and locking · RabbitMQ  
**Quality** · PHPUnit · PHPStan · Git · GitHub Actions · Docker Compose · Linux  
**Front & mobile** · TypeScript · Vue 3 · React · Twig · Tailwind · Flutter

---

<p align="center">Open to full-time roles in France, Luxembourg and remote · <a href="mailto:amine@bncd.dev">amine@bncd.dev</a></p>
