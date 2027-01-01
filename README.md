<!-- trace:request:start -->
# Prince Koladiya

I build full-stack applications where the hard part happens after you click — reserving a seat, processing a job or checking an AI answer.

<picture>
<source media="(max-width: 520px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/hero-mobile-dark-still.svg">
<source media="(max-width: 520px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/hero-mobile-light-still.svg">
<source media="(max-width: 520px) and (prefers-color-scheme: dark)" srcset="assets/trace/hero-mobile-dark.svg">
<source media="(max-width: 520px)" srcset="assets/trace/hero-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/hero-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/hero-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/hero-dark.svg">
<img width="100%" src="assets/trace/hero-light.svg" alt="Prince Koladiya · Full-stack software engineer · Example seat booking from browser through API and lock to confirmation">
</picture>

[Projects](#projects)  ·  [Freelance](#freelance)  ·  [Contact](#contact)

Full-stack software engineer · Backend systems  /  Distributed processing  /  Applied AI
<!-- trace:request:end -->

<!-- trace:route:start -->
## Route

**02 / Tools across projects**

<picture>
<source media="(max-width: 520px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/route-mobile-dark-still.svg">
<source media="(max-width: 520px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/route-mobile-light-still.svg">
<source media="(max-width: 520px) and (prefers-color-scheme: dark)" srcset="assets/trace/route-mobile-dark.svg">
<source media="(max-width: 520px)" srcset="assets/trace/route-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/route-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/route-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/route-dark.svg">
<img width="100%" src="assets/trace/route-light.svg" alt="API connections across separate project stacks">
</picture>

**Clients** React · React Native  
**Services** Fastify · Express  
**Data** PostgreSQL · Redis  
**Messaging** RabbitMQ · WebSocket  
**Operations** Docker
<!-- trace:route:end -->

<!-- trace:projects:start -->
## Projects

**03 / Build**

### [TicketHub](https://github.com/Prince-Koladiya09/Ticket_Hub)

**Can two people hold the same seat?** A Redis Lua script checks every seat before locking any. One conflict rejects the whole group. The live map updates over sockets, and abandoned holds expire after five minutes by default.

<picture>
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/Ticket_Hub-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/Ticket_Hub-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/Ticket_Hub-dark.svg">
<img width="100%" src="assets/trace/Ticket_Hub-light.svg" alt="A + B → Lua lock → A holds → B blocked">
</picture>

React · Node.js · Redis · Socket.IO  ·  [Inspect source](https://github.com/Prince-Koladiya09/Ticket_Hub/blob/main/server/src/modules/booking/seatLock.service.js)

### [Distributed Job Queue](https://github.com/Prince-Koladiya09/Distributed_job_queue)

**Where did my job go?** Fastify accepts work and a worker claims it from Redis. PostgreSQL records transitions for inspection. React gets updates over WebSocket. Capped backoff delays retries, and jobs that exhaust them enter the dead-letter queue.

<picture>
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/Distributed_job_queue-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/Distributed_job_queue-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/Distributed_job_queue-dark.svg">
<img width="100%" src="assets/trace/Distributed_job_queue-light.svg" alt="Fastify → Redis → Worker → Live UI">
</picture>

Fastify · Redis · PostgreSQL · React  ·  [Inspect source](https://github.com/Prince-Koladiya09/Distributed_job_queue/blob/main/packages/worker/src/process.js)

### [ResolveAI](https://github.com/Prince-Koladiya09/ResolveAI)

**Which source backs this reply?** A support agent compares the draft with a source revision before recording a decision. Human review adds a step and leaves an audit trail. This local demo never sends the message.

<picture>
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/ResolveAI-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/ResolveAI-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/ResolveAI-dark.svg">
<img width="100%" src="assets/trace/ResolveAI-light.svg" alt="Ticket → Revision → Review → Record">
</picture>

Python · FastAPI · React  ·  [Inspect source](https://github.com/Prince-Koladiya09/ResolveAI/blob/main/apps/api/reviews.py)

### [RetailIQ](https://github.com/Prince-Koladiya09/RetailIQ)

**Which data produced this forecast?** Analysts can trace a run to a dataset version. Background jobs separate computation from the dashboard. Model approval adds a checkpoint before use. Historical sales are observations, while forecasts are estimates.

<picture>
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/RetailIQ-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/RetailIQ-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/RetailIQ-dark.svg">
<img width="100%" src="assets/trace/RetailIQ-light.svg" alt="Snapshot → Job → Approval → Forecast">
</picture>

Python · FastAPI · React  ·  [Inspect source](https://github.com/Prince-Koladiya09/RetailIQ/blob/main/retailiq/routes.py)

### [RepoMind](https://github.com/Prince-Koladiya09/RepoMind)

**What breaks if I change this function?** This developer tool indexes JavaScript and TypeScript locally. Follow dependencies back to source before changing a symbol. The index gives reviewers a starting point, but runtime behavior still needs tests.

<picture>
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/RepoMind-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/RepoMind-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/RepoMind-dark.svg">
<img width="100%" src="assets/trace/RepoMind-light.svg" alt="Source → Index → Callers → Evidence">
</picture>

Node.js · TypeScript  ·  [Inspect source](https://github.com/Prince-Koladiya09/RepoMind/blob/main/packages/core/changes.ts)

### [InkSpace](https://github.com/Prince-Koladiya09/inkspace)

**When will a new post appear in search?** The CMS publishes an event through RabbitMQ. A search consumer indexes the post in Elasticsearch. Publishing can finish before indexing, so a new post may briefly be missing from results.

<picture>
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

**04 / Deliver**

### YouthQit · B2B wholesale platform

**From bulk orders on mobile to fulfillment on the web.**

<picture>
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/delivery-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/delivery-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/delivery-dark.svg">
<img width="100%" src="assets/trace/delivery-light.svg" alt="Buyer → Bulk order → Staff">
</picture>

I worked on the backend as a freelance developer. Buyers browse a catalog and place bulk orders on mobile. Staff use the web dashboard to manage products, orders, invoices and staff access.

React Native · React / Vite / MUI · Node.js · Express · MongoDB

[Need a custom ordering system or an internal dashboard? Let’s talk.](mailto:pkoladiya6@gmail.com)
<!-- trace:freelance:end -->

<!-- trace:activity:start -->
## Activity

**05 / Observe**

<picture>
<source media="(max-width: 520px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/chart-mobile-dark-still.svg">
<source media="(max-width: 520px) and (prefers-reduced-motion: reduce)" srcset="assets/trace/chart-mobile-light-still.svg">
<source media="(max-width: 520px) and (prefers-color-scheme: dark)" srcset="assets/trace/chart-mobile-dark.svg">
<source media="(max-width: 520px)" srcset="assets/trace/chart-mobile-light.svg">
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/chart-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/chart-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/chart-dark.svg">
<img width="100%" src="assets/trace/chart-light.svg" alt="28 complete UTC days of author commits in featured projects and public repository totals">
</picture>

Local chart counts daily commits on featured default branches. Repository and star totals exclude forks. This is a subset of public activity.

<picture>
<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/trace/snake-dark-still.svg">
<source media="(prefers-reduced-motion: reduce)" srcset="assets/trace/snake-light-still.svg">
<source media="(prefers-color-scheme: dark)" srcset="assets/trace/snake-dark.svg">
<img width="100%" src="assets/trace/snake-light.svg" alt="Public activity snake. Static fallback shows up to four featured commits per day">
</picture>
<!-- trace:activity:end -->

<!-- trace:contact:start -->
## Contact

**06 / Connect**

Based in India · Amazon ML Summer School 2026 · Open to internships and collaborations.

[Engineering opportunities](https://linkedin.com/in/prince-koladiya-47782727a) · [Freelance inquiries](mailto:pkoladiya6@gmail.com)

[GitHub](https://github.com/Prince-Koladiya09) · [LinkedIn](https://linkedin.com/in/prince-koladiya-47782727a) · [pkoladiya6@gmail.com](mailto:pkoladiya6@gmail.com)
<!-- trace:contact:end -->

