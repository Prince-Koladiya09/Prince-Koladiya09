# Prince Koladiya

Full-Stack Software Engineer

Distributed Systems &#124; Backend Engineering &#124; Applied AI

I build full-stack applications for ticketing, wholesale commerce and customer support. My backend work focuses on keeping data consistent, recovering from failed jobs and making AI-generated answers easy to verify.

[Featured projects](#projects)  ·  [Client work](#freelance)  ·  [System design](#design)  ·  [Contact](#contact)

## Technology stack

**Frontend** React · Next.js · TypeScript · JavaScript  
**Backend** Node.js · Fastify · Express · Python  
**Data** PostgreSQL · MongoDB · Redis · Elasticsearch  
**Distributed systems** RabbitMQ · WebSockets · Workers · Queues  
**Infrastructure** Docker · AWS S3 · GitHub Actions  
**Applied AI** scikit-learn · statsmodels · pandas · NumPy

## Projects

### [TicketHub](https://github.com/Prince-Koladiya09/Ticket_Hub)

**Can two people hold the same seat?** A Redis Lua script checks every seat before locking any. One conflict rejects the whole group. The live map updates over sockets, and abandoned holds expire after five minutes by default.

React · Node.js · Redis · Socket.IO  ·  [Inspect source](https://github.com/Prince-Koladiya09/Ticket_Hub/blob/main/server/src/modules/booking/seatLock.service.js)

### [Distributed Job Queue](https://github.com/Prince-Koladiya09/Distributed_job_queue)

**Where did my job go?** Fastify accepts work and workers claim jobs from Redis. React receives status updates over WebSocket. Capped exponential backoff spaces out retries. Exhausted jobs enter the dead-letter queue.

Fastify · Redis · PostgreSQL · React  ·  [Inspect source](https://github.com/Prince-Koladiya09/Distributed_job_queue/blob/main/packages/worker/src/process.js)

### [ResolveAI](https://github.com/Prince-Koladiya09/ResolveAI)

**Which source backs this reply?** A support agent compares the draft with a source revision before recording a decision. Human review adds a step and leaves an audit trail. This local demo never sends the message.

Python · FastAPI · React  ·  [Inspect source](https://github.com/Prince-Koladiya09/ResolveAI/blob/main/apps/api/reviews.py)

### [RetailIQ](https://github.com/Prince-Koladiya09/RetailIQ)

**Which data produced this forecast?** Analysts can trace a run to a dataset version. Background jobs separate computation from the dashboard. Model approval adds a checkpoint before use. Historical sales are observations, while forecasts are estimates.

Python · FastAPI · React  ·  [Inspect source](https://github.com/Prince-Koladiya09/RetailIQ/blob/main/retailiq/routes.py)

### [RepoMind](https://github.com/Prince-Koladiya09/RepoMind)

**What breaks if I change this function?** This developer tool indexes JavaScript and TypeScript locally. Follow dependencies back to source before changing a symbol. The index gives reviewers a starting point, but runtime behavior still needs tests.

Node.js · TypeScript  ·  [Inspect source](https://github.com/Prince-Koladiya09/RepoMind/blob/main/packages/core/changes.ts)

### [InkSpace](https://github.com/Prince-Koladiya09/inkspace)

**When will a new post appear in search?** The CMS publishes an event through RabbitMQ. A search consumer indexes the post in Elasticsearch. Publishing can finish before indexing, so a new post may briefly be missing from results.

Node.js · RabbitMQ · Elasticsearch  ·  [Inspect source](https://github.com/Prince-Koladiya09/inkspace/blob/main/search-service/src/config/rabbitmq.js)

**More work**  
[hiver&#95;support&#95;agent](https://github.com/Prince-Koladiya09/hiver_support_agent) · [PairsEdge](https://github.com/Prince-Koladiya09/PairsEdge) · [demand&#95;forecast](https://github.com/Prince-Koladiya09/demand_forecast) · [resume&#95;sceener](https://github.com/Prince-Koladiya09/resume_sceener) · [mf-analytics](https://github.com/Prince-Koladiya09/mf-analytics) · [B2B-RFP-Agent](https://github.com/Prince-Koladiya09/B2B-RFP-Agent) · [snip&#95;url](https://github.com/Prince-Koladiya09/snip_url)

## Freelance

### YouthQit · B2B wholesale platform

**From bulk ordering on mobile to fulfillment on the web.**

I worked on the backend as a freelance developer. Buyers browse a catalog and place bulk orders on mobile. Staff use the web dashboard to manage products, orders, invoices and staff access.

React Native · React / Vite / MUI · Node.js · Express · MongoDB · AWS S3 · Firebase · Razorpay

[Need a custom ordering system, business dashboard or backend automation? Let's build it.](mailto:pkoladiya6@gmail.com)

## Design

**05 / System design**

### Who owns a seat when checkout times out?

A lease frees abandoned seats. A delayed checkout must prove it still owns the lock before releasing it, or it could remove the next buyer’s hold. [Inspect TicketHub](https://github.com/Prince-Koladiya09/Ticket_Hub/blob/main/server/src/modules/booking/seatLock.service.js)

### What if the search index is offline?

InkSpace routes failed indexing attempts back through a retry queue. A persistent failure goes to a dead-letter queue for investigation, so search can lag behind published content. [Inspect InkSpace](https://github.com/Prince-Koladiya09/inkspace/blob/main/search-service/src/config/rabbitmq.js)

## Activity

The chart counts my commits on featured default branches over 28 complete UTC days. Public repository and star totals exclude forks. Languages show repository counts by primary language. Push dates include all authors.

## Contact

Based in India · Amazon ML Summer School 2026 · Open to internships and collaborations.

[Engineering opportunities](https://linkedin.com/in/prince-koladiya-47782727a) · [Freelance inquiries](mailto:pkoladiya6@gmail.com)

[GitHub](https://github.com/Prince-Koladiya09) · [LinkedIn](https://linkedin.com/in/prince-koladiya-47782727a) · [pkoladiya6@gmail.com](mailto:pkoladiya6@gmail.com)
