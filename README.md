<!-- trace:request:start -->
<picture>
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/hero-mobile-dark-still.svg">
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/hero-mobile-light-still.svg">
<source media="(max-width: 680px) and (prefers-color-scheme: dark)" srcset="assets/trace/hero-mobile-dark.svg">
<source media="(max-width: 680px)" srcset="assets/trace/hero-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/hero-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/hero-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/hero-dark.svg">
<img width="100%" src="assets/trace/hero-light.svg" alt="Prince Koladiya · Full-Stack Software Engineer · Client through API gateway to service, database and background worker">
</picture>

[Projects](#projects)  ·  [Freelance](#freelance)  ·  [System design](#design)  ·  [Contact](#contact)

I build full-stack applications where the hard part happens after you click — reserving a seat, processing a job or checking an AI answer.

**Prince Koladiya** · Full-Stack Software Engineer · Distributed Systems &#124; Backend Engineering &#124; Applied AI
<!-- trace:request:end -->

<!-- trace:route:start -->
## Route

Tools I use across different projects.

<picture>
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/route-mobile-dark-still.svg">
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/route-mobile-light-still.svg">
<source media="(max-width: 680px) and (prefers-color-scheme: dark)" srcset="assets/trace/route-mobile-dark.svg">
<source media="(max-width: 680px)" srcset="assets/trace/route-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/route-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/route-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/route-dark.svg">
<img width="100%" src="assets/trace/route-light.svg" alt="API connections across separate project stacks">
</picture>

**Frontend** React · Next.js · TypeScript · JavaScript  
**Backend** Node.js · Fastify · Express · Python  
**Data** PostgreSQL · MongoDB · Redis · Elasticsearch  
**Distributed systems** RabbitMQ · WebSockets · Workers · Queues  
**Infrastructure** Docker · AWS S3 · GitHub Actions  
**Applied AI** scikit-learn · statsmodels · pandas · NumPy
<!-- trace:route:end -->

<!-- trace:projects:start -->
## Projects

From user action to system behavior.

### [TicketHub](https://github.com/Prince-Koladiya09/Ticket_Hub)

**Can two people hold the same seat?** A Redis Lua script checks every seat before locking any. One conflict rejects the whole group. The live map updates over sockets, and abandoned holds expire after five minutes by default.

<picture>
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/Ticket_Hub-mobile-dark-still.svg">
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/Ticket_Hub-mobile-light-still.svg">
<source media="(max-width: 680px) and (prefers-color-scheme: dark)" srcset="assets/trace/Ticket_Hub-mobile-dark.svg">
<source media="(max-width: 680px)" srcset="assets/trace/Ticket_Hub-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/Ticket_Hub-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/Ticket_Hub-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/Ticket_Hub-dark.svg">
<img width="100%" src="assets/trace/Ticket_Hub-light.svg" alt="A + B → Lua lock → A holds → B blocked">
</picture>

React · Node.js · Redis · Socket.IO  ·  [Inspect source](https://github.com/Prince-Koladiya09/Ticket_Hub/blob/main/server/src/modules/booking/seatLock.service.js)

### [Distributed Job Queue](https://github.com/Prince-Koladiya09/Distributed_job_queue)

**Where did my job go?** Fastify accepts work and workers claim jobs from Redis. React receives status updates over WebSocket. Capped exponential backoff spaces out retries. Exhausted jobs enter the dead-letter queue.

<picture>
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/Distributed_job_queue-mobile-dark-still.svg">
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/Distributed_job_queue-mobile-light-still.svg">
<source media="(max-width: 680px) and (prefers-color-scheme: dark)" srcset="assets/trace/Distributed_job_queue-mobile-dark.svg">
<source media="(max-width: 680px)" srcset="assets/trace/Distributed_job_queue-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/Distributed_job_queue-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/Distributed_job_queue-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/Distributed_job_queue-dark.svg">
<img width="100%" src="assets/trace/Distributed_job_queue-light.svg" alt="Fastify → Redis → Worker → Live UI">
</picture>

Fastify · Redis · PostgreSQL · React  ·  [Inspect source](https://github.com/Prince-Koladiya09/Distributed_job_queue/blob/main/packages/worker/src/process.js)

### [ResolveAI](https://github.com/Prince-Koladiya09/ResolveAI)

**Which source backs this reply?** A support agent compares the draft with a source revision before recording a decision. Human review adds a step and leaves an audit trail. This local demo never sends the message.

<picture>
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/ResolveAI-mobile-dark-still.svg">
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/ResolveAI-mobile-light-still.svg">
<source media="(max-width: 680px) and (prefers-color-scheme: dark)" srcset="assets/trace/ResolveAI-mobile-dark.svg">
<source media="(max-width: 680px)" srcset="assets/trace/ResolveAI-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/ResolveAI-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/ResolveAI-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/ResolveAI-dark.svg">
<img width="100%" src="assets/trace/ResolveAI-light.svg" alt="Ticket → Revision → Review → Record">
</picture>

Python · FastAPI · React  ·  [Inspect source](https://github.com/Prince-Koladiya09/ResolveAI/blob/main/apps/api/reviews.py)

### [RetailIQ](https://github.com/Prince-Koladiya09/RetailIQ)

**Which data produced this forecast?** Analysts can trace a run to a dataset version. Background jobs separate computation from the dashboard. Model approval adds a checkpoint before use. Historical sales are observations, while forecasts are estimates.

<picture>
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/RetailIQ-mobile-dark-still.svg">
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/RetailIQ-mobile-light-still.svg">
<source media="(max-width: 680px) and (prefers-color-scheme: dark)" srcset="assets/trace/RetailIQ-mobile-dark.svg">
<source media="(max-width: 680px)" srcset="assets/trace/RetailIQ-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/RetailIQ-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/RetailIQ-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/RetailIQ-dark.svg">
<img width="100%" src="assets/trace/RetailIQ-light.svg" alt="Snapshot → Job → Approval → Forecast">
</picture>

Python · FastAPI · React  ·  [Inspect source](https://github.com/Prince-Koladiya09/RetailIQ/blob/main/retailiq/routes.py)

### [RepoMind](https://github.com/Prince-Koladiya09/RepoMind)

**What breaks if I change this function?** This developer tool indexes JavaScript and TypeScript locally. Follow dependencies back to source before changing a symbol. The index gives reviewers a starting point, but runtime behavior still needs tests.

<picture>
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/RepoMind-mobile-dark-still.svg">
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/RepoMind-mobile-light-still.svg">
<source media="(max-width: 680px) and (prefers-color-scheme: dark)" srcset="assets/trace/RepoMind-mobile-dark.svg">
<source media="(max-width: 680px)" srcset="assets/trace/RepoMind-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/RepoMind-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/RepoMind-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/RepoMind-dark.svg">
<img width="100%" src="assets/trace/RepoMind-light.svg" alt="Source → Index → Callers → Evidence">
</picture>

Node.js · TypeScript  ·  [Inspect source](https://github.com/Prince-Koladiya09/RepoMind/blob/main/packages/core/changes.ts)

### [InkSpace](https://github.com/Prince-Koladiya09/inkspace)

**When will a new post appear in search?** The CMS publishes an event through RabbitMQ. A search consumer indexes the post in Elasticsearch. Publishing can finish before indexing, so a new post may briefly be missing from results.

<picture>
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/inkspace-mobile-dark-still.svg">
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/inkspace-mobile-light-still.svg">
<source media="(max-width: 680px) and (prefers-color-scheme: dark)" srcset="assets/trace/inkspace-mobile-dark.svg">
<source media="(max-width: 680px)" srcset="assets/trace/inkspace-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/inkspace-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/inkspace-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/inkspace-dark.svg">
<img width="100%" src="assets/trace/inkspace-light.svg" alt="Post → RabbitMQ → Index → Search">
</picture>

Node.js · RabbitMQ · Elasticsearch  ·  [Inspect source](https://github.com/Prince-Koladiya09/inkspace/blob/main/search-service/src/config/rabbitmq.js)

**More work**  
[hiver&#95;support&#95;agent](https://github.com/Prince-Koladiya09/hiver_support_agent) · [PairsEdge](https://github.com/Prince-Koladiya09/PairsEdge) · [demand&#95;forecast](https://github.com/Prince-Koladiya09/demand_forecast) · [resume&#95;sceener](https://github.com/Prince-Koladiya09/resume_sceener) · [mf-analytics](https://github.com/Prince-Koladiya09/mf-analytics) · [B2B-RFP-Agent](https://github.com/Prince-Koladiya09/B2B-RFP-Agent) · [snip&#95;url](https://github.com/Prince-Koladiya09/snip_url)
<!-- trace:projects:end -->

<!-- trace:freelance:start -->
## Freelance

### YouthQit · B2B wholesale platform

**From bulk ordering on mobile to fulfillment on the web.**

<picture>
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/delivery-mobile-dark-still.svg">
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/delivery-mobile-light-still.svg">
<source media="(max-width: 680px) and (prefers-color-scheme: dark)" srcset="assets/trace/delivery-mobile-dark.svg">
<source media="(max-width: 680px)" srcset="assets/trace/delivery-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/delivery-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/delivery-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/delivery-dark.svg">
<img width="100%" src="assets/trace/delivery-light.svg" alt="Browse → Cart → Order → Processing → Invoice · MongoDB, AWS S3, Firebase, Razorpay">
</picture>

I worked on the backend as a freelance developer. Buyers browse a catalog and place bulk orders on mobile. Staff use the web dashboard to manage products, orders, invoices and staff access.

React Native · React / Vite / MUI · Node.js · Express · MongoDB · AWS S3 · Firebase · Razorpay

[Need a custom ordering system, business dashboard or backend automation? Let's build it.](mailto:pkoladiya6@gmail.com)
<!-- trace:freelance:end -->

<!-- trace:design:start -->
## Design

**05 / System design**

### Who owns a seat when checkout times out?

<picture>
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/pattern-0-mobile-dark-still.svg">
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/pattern-0-mobile-light-still.svg">
<source media="(max-width: 680px) and (prefers-color-scheme: dark)" srcset="assets/trace/pattern-0-mobile-dark.svg">
<source media="(max-width: 680px)" srcset="assets/trace/pattern-0-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/pattern-0-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/pattern-0-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/pattern-0-dark.svg">
<img width="100%" src="assets/trace/pattern-0-light.svg" alt="Hold seat → Conflict → Hold expires → New hold">
</picture>

A lease frees abandoned seats. A delayed checkout must prove it still owns the lock before releasing it, or it could remove the next buyer’s hold. [Inspect TicketHub](https://github.com/Prince-Koladiya09/Ticket_Hub/blob/main/server/src/modules/booking/seatLock.service.js)

### What if the search index is offline?

<picture>
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/pattern-1-mobile-dark-still.svg">
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/pattern-1-mobile-light-still.svg">
<source media="(max-width: 680px) and (prefers-color-scheme: dark)" srcset="assets/trace/pattern-1-mobile-dark.svg">
<source media="(max-width: 680px)" srcset="assets/trace/pattern-1-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/pattern-1-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/pattern-1-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/pattern-1-dark.svg">
<img width="100%" src="assets/trace/pattern-1-light.svg" alt="Index failed → Redelivery → Retries exhausted">
</picture>

InkSpace routes failed indexing attempts back through a retry queue. A persistent failure goes to a dead-letter queue for investigation, so search can lag behind published content. [Inspect InkSpace](https://github.com/Prince-Koladiya09/inkspace/blob/main/search-service/src/config/rabbitmq.js)
<!-- trace:design:end -->

<!-- trace:activity:start -->
## Activity

<picture>
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/chart-mobile-dark-still.svg">
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/chart-mobile-light-still.svg">
<source media="(max-width: 680px) and (prefers-color-scheme: dark)" srcset="assets/trace/chart-mobile-dark.svg">
<source media="(max-width: 680px)" srcset="assets/trace/chart-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/chart-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/chart-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/chart-dark.svg">
<img width="100%" src="assets/trace/chart-light.svg" alt="28 complete UTC days of author commits in featured projects and public repository totals">
</picture>

The chart counts my commits on featured default branches over 28 complete UTC days. Public repository and star totals exclude forks. Languages show repository counts by primary language. Push dates include all authors.

<picture>
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/snake-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/snake-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/snake-dark.svg">
<img width="100%" src="assets/trace/snake-light.svg" alt="Public activity snake. Static fallback shows up to four featured commits per day">
</picture>
<!-- trace:activity:end -->

<!-- trace:contact:start -->
## Contact

<picture>
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/contact-mobile-dark-still.svg">
<source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/contact-mobile-light-still.svg">
<source media="(max-width: 680px) and (prefers-color-scheme: dark)" srcset="assets/trace/contact-mobile-dark.svg">
<source media="(max-width: 680px)" srcset="assets/trace/contact-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/contact-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/contact-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/contact-dark.svg">
<img width="100%" src="assets/trace/contact-light.svg" alt="Successful response returning to the client">
</picture>

Based in India · Amazon ML Summer School 2026 · Open to internships and collaborations.

[Engineering opportunities](https://linkedin.com/in/prince-koladiya-47782727a) · [Freelance inquiries](mailto:pkoladiya6@gmail.com)

[GitHub](https://github.com/Prince-Koladiya09) · [LinkedIn](https://linkedin.com/in/prince-koladiya-47782727a) · [pkoladiya6@gmail.com](mailto:pkoladiya6@gmail.com)
<!-- trace:contact:end -->

