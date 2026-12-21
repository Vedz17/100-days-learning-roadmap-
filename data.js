/**
 * Curriculum Data for System Design (100 Days) & Python & Agentic AI Plan (42 Days)
 * Each track has phases and topics. Every topic has:
 * - id: stable unique identifier (used as key in localStorage)
 * - day: day number within the track
 * - week: week label (e.g. "W1")
 * - phaseId: parent phase identifier
 * - title: topic title
 * - task: study mode / micro-task / deliverable
 * - source: source badge label
 * - isRevision: boolean for Sunday Revision filter
 */

const ROADMAP_DATA = {
  systemDesign: {
    id: 'systemDesign',
    label: 'System Design (100 Days)',
    shortLabel: 'System Design',
    subtitle: 'Padho with Pratyush, roadmap.sh, HLD Case Studies & AI System Design',
    phases: [
      {
        id: 'sd-p1',
        title: 'Phase 1: Padho with Pratyush (Foundations)',
        subtitle: '2 videos/day for Ep 1–5, then 1 video/day from Ep 6 onwards',
        resourceUrl: 'https://youtube.com/playlist?list=PLCy4-Mb2upaQ&si=kqjzVdutW-oWZVe9',
        resourceLabel: 'Open Playlist ↗',
        topics: [
          {
            id: 'sd-1',
            day: 1,
            week: 'W1',
            phaseId: 'sd-p1',
            title: 'Ep 1: Intro & HLD vs LLD + Ep 2: Working of a System (DNS, IP, Request Flow)',
            task: 'Task: Draw Instagram request-flow diagram.',
            source: 'Padho with Pratyush',
            isRevision: false
          },
          {
            id: 'sd-2',
            day: 2,
            week: 'W1',
            phaseId: 'sd-p1',
            title: 'Ep 3: Measuring a System (Latency, Throughput, Availability/Nines) + Ep 4: Story of an App Growing Up',
            task: 'Task: Calc 99.9% vs 99.99% downtime.',
            source: 'Padho with Pratyush',
            isRevision: false
          },
          {
            id: 'sd-3',
            day: 3,
            week: 'W1',
            phaseId: 'sd-p1',
            title: 'Ep 5: Horizontal vs Vertical Scaling',
            task: 'Task: Compare cost, SPOF, limits.',
            source: 'Padho with Pratyush',
            isRevision: false
          },
          {
            id: 'sd-4',
            day: 4,
            week: 'W1',
            phaseId: 'sd-p1',
            title: 'Ep 6: SQL vs NoSQL — What, When, and Why',
            task: 'Task: Pick SQL vs NoSQL for 5 real apps.',
            source: 'Padho with Pratyush',
            isRevision: false
          },
          {
            id: 'sd-5',
            day: 5,
            week: 'W1',
            phaseId: 'sd-p1',
            title: 'Ep 7: Load Balancers & Traffic Distribution Algorithms',
            task: 'Task: Compare Round Robin, Least Conn, IP Hash.',
            source: 'Padho with Pratyush',
            isRevision: false
          },
          {
            id: 'sd-6',
            day: 6,
            week: 'W1',
            phaseId: 'sd-p1',
            title: 'Ep 8: Database Replication (Master-Slave, Read Replicas, Lag)',
            task: 'Task: Draw 1-Primary, 3-Replica setup.',
            source: 'Padho with Pratyush',
            isRevision: false
          },
          {
            id: 'sd-7',
            day: 7,
            week: 'W1',
            phaseId: 'sd-p1',
            title: 'Sunday Revision Day',
            task: 'Redraw Week 1 diagrams from memory & catch up.',
            source: 'Sunday Revision',
            isRevision: true
          },
          {
            id: 'sd-8',
            day: 8,
            week: 'W2',
            phaseId: 'sd-p1',
            title: 'Ep 9: Database Partitioning & Sharding',
            task: 'Task: Compare range vs hash sharding.',
            source: 'Padho with Pratyush',
            isRevision: false
          },
          {
            id: 'sd-9',
            day: 9,
            week: 'W2',
            phaseId: 'sd-p1',
            title: 'Ep 10: Caching (Redis, Cache-Aside, Write-Through, Eviction)',
            task: 'Task: Map LRU vs LFU eviction use cases.',
            source: 'Padho with Pratyush',
            isRevision: false
          },
          {
            id: 'sd-10',
            day: 10,
            week: 'W2',
            phaseId: 'sd-p1',
            title: 'Ep 11: Object Storage & CDNs',
            task: 'Task: Solve stale logo.png cache fix.',
            source: 'Padho with Pratyush',
            isRevision: false
          },
          {
            id: 'sd-11',
            day: 11,
            week: 'W2',
            phaseId: 'sd-p1',
            title: 'Ep 12: APIs (REST, HTTP Methods, Idempotency)',
            task: 'Task: Solve idempotency of like count.',
            source: 'Padho with Pratyush',
            isRevision: false
          },
          {
            id: 'sd-12',
            day: 12,
            week: 'W2',
            phaseId: 'sd-p1',
            title: 'Ep 13: Real-Time Communication (Polling, SSE, WebSockets)',
            task: 'Task: Solve 50L users polling RPS math.',
            source: 'Padho with Pratyush',
            isRevision: false
          },
          {
            id: 'sd-13',
            day: 13,
            week: 'W2',
            phaseId: 'sd-p1',
            title: 'Ep 14: Message Queues in System Design (Producer-Consumer, Async)',
            task: 'Task: Draw async order-processing queue.',
            source: 'Padho with Pratyush',
            isRevision: false
          },
          {
            id: 'sd-14',
            day: 14,
            week: 'W2',
            phaseId: 'sd-p1',
            title: 'Sunday Revision Day',
            task: 'Consolidate all Pratyush notes & homework.',
            source: 'Sunday Revision',
            isRevision: true
          }
        ]
      },
      {
        id: 'sd-p2',
        title: 'Phase 2: Architecture & Networking (roadmap.sh)',
        subtitle: '1 topic/day — Protocols, Proxies, API Styles & Estimation',
        topics: [
          {
            id: 'sd-15',
            day: 15,
            week: 'W3',
            phaseId: 'sd-p2',
            title: 'API Styles Beyond REST: GraphQL vs gRPC vs SOAP',
            task: 'Compare payload size, schema contracts, and streaming support.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-16',
            day: 16,
            week: 'W3',
            phaseId: 'sd-p2',
            title: 'Forward Proxy vs Reverse Proxy vs API Gateway',
            task: 'Map TLS termination, auth, routing, and rate limiting responsibilities.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-17',
            day: 17,
            week: 'W3',
            phaseId: 'sd-p2',
            title: 'TCP vs UDP & QUIC (HTTP/3)',
            task: 'Trace handshake overhead, head-of-line blocking, and 0-RTT.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-18',
            day: 18,
            week: 'W3',
            phaseId: 'sd-p2',
            title: 'Monolithic vs Microservices Architecture',
            task: 'List operational complexity, deployment independence & boundary trade-offs.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-19',
            day: 19,
            week: 'W3',
            phaseId: 'sd-p2',
            title: 'Event-Driven Architecture & Choreography vs Orchestration',
            task: 'Sketch an e-commerce checkout flow using both approaches.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-20',
            day: 20,
            week: 'W3',
            phaseId: 'sd-p2',
            title: 'Back-of-the-Envelope Estimation (QPS, Storage, Bandwidth)',
            task: 'Calculate QPS, peak QPS (2-3x), and 5-year storage for a 10M DAU app.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-21',
            day: 21,
            week: 'W3',
            phaseId: 'sd-p2',
            title: 'Sunday Revision Day',
            task: 'Review Architecture & Networking notes + estimation formulas.',
            source: 'Sunday Revision',
            isRevision: true
          }
        ]
      },
      {
        id: 'sd-p3',
        title: 'Phase 3: Performance & Resilience Patterns (roadmap.sh)',
        subtitle: 'Rate Limiting, Consistent Hashing, Fault Tolerance & Caching Patterns',
        topics: [
          {
            id: 'sd-22',
            day: 22,
            week: 'W4',
            phaseId: 'sd-p3',
            title: 'Rate Limiting Algorithms (Token Bucket, Leaky Bucket, Sliding Window)',
            task: 'Compare memory footprint, burst handling & Redis implementation.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-23',
            day: 23,
            week: 'W4',
            phaseId: 'sd-p3',
            title: 'Consistent Hashing (Hash Ring & Virtual Nodes)',
            task: 'Trace key redistribution when adding/removing a node.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-24',
            day: 24,
            week: 'W4',
            phaseId: 'sd-p3',
            title: 'Heartbeats, Health Checks & Failover Strategies',
            task: 'Contrast active-passive vs active-active failover & split-brain risks.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-25',
            day: 25,
            week: 'W4',
            phaseId: 'sd-p3',
            title: 'Retry Patterns, Exponential Backoff & Jitter',
            task: 'Explain why full jitter prevents synchronized retry storms.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-26',
            day: 26,
            week: 'W4',
            phaseId: 'sd-p3',
            title: 'Circuit Breaker & Bulkhead Patterns',
            task: 'Draw Closed -> Open -> Half-Open state transitions & thread-pool isolation.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-27',
            day: 27,
            week: 'W4',
            phaseId: 'sd-p3',
            title: 'Throttling, Load Shedding & Queue-Based Load Leveling',
            task: 'Design graceful degradation for non-critical endpoints under 5x spike.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-28',
            day: 28,
            week: 'W4',
            phaseId: 'sd-p3',
            title: 'Sunday Revision Day',
            task: 'Revise resilience patterns & redraw Circuit Breaker + Hash Ring.',
            source: 'Sunday Revision',
            isRevision: true
          },
          {
            id: 'sd-29',
            day: 29,
            week: 'W5',
            phaseId: 'sd-p3',
            title: 'Thundering Herd & Cache Stampede Prevention',
            task: 'Compare mutex locks, probabilistic early expiration, and background refresh.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-30',
            day: 30,
            week: 'W5',
            phaseId: 'sd-p3',
            title: 'Bloom Filters & Probabilistic Data Structures',
            task: 'Map HyperLogLog, Count-Min Sketch & Bloom Filter space/accuracy trade-offs.',
            source: 'roadmap.sh',
            isRevision: false
          }
        ]
      },
      {
        id: 'sd-p4',
        title: 'Phase 4: Advanced Data Management (roadmap.sh)',
        subtitle: 'Storage Engines, CAP/PACELC, Distributed Transactions & Data Models',
        topics: [
          {
            id: 'sd-31',
            day: 31,
            week: 'W5',
            phaseId: 'sd-p4',
            title: 'Database Indexing (B-Tree, LSM Tree, Composite Indexes)',
            task: 'Compare read-heavy B-Tree vs write-heavy LSM Tree compaction.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-32',
            day: 32,
            week: 'W5',
            phaseId: 'sd-p4',
            title: 'ACID vs BASE & Transaction Isolation Levels',
            task: 'Trace Dirty Read, Non-Repeatable Read, Phantom Read & MVCC.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-33',
            day: 33,
            week: 'W5',
            phaseId: 'sd-p4',
            title: 'CAP Theorem & PACELC Theorem',
            task: 'Classify DynamoDB, Cassandra, Postgres, and Spanner under PACELC.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-34',
            day: 34,
            week: 'W5',
            phaseId: 'sd-p4',
            title: 'Consistency Models (Strong, Eventual, Causal, Read-Your-Writes)',
            task: 'Match each consistency level to concrete user-facing features.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-35',
            day: 35,
            week: 'W5',
            phaseId: 'sd-p4',
            title: 'Sunday Revision Day',
            task: 'Consolidate Indexing, Isolation Levels & CAP/PACELC notes.',
            source: 'Sunday Revision',
            isRevision: true
          },
          {
            id: 'sd-36',
            day: 36,
            week: 'W6',
            phaseId: 'sd-p4',
            title: 'Distributed Transactions (2PC, Sagas, Outbox Pattern)',
            task: 'Draw Transactional Outbox + CDC flow to avoid dual-write bugs.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-37',
            day: 37,
            week: 'W6',
            phaseId: 'sd-p4',
            title: 'CQRS (Command Query Responsibility Segregation)',
            task: 'Identify when read/write model separation justifies eventual consistency.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-38',
            day: 38,
            week: 'W6',
            phaseId: 'sd-p4',
            title: 'Event Sourcing Pattern',
            task: 'Design append-only event log + snapshots for fast state reconstruction.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-39',
            day: 39,
            week: 'W6',
            phaseId: 'sd-p4',
            title: 'NoSQL Deep Dive: Key-Value, Document, Wide-Column, Graph',
            task: 'Create a 4-row decision matrix with data model & query patterns.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-40',
            day: 40,
            week: 'W6',
            phaseId: 'sd-p4',
            title: 'Vector Databases & Time-Series Databases',
            task: 'Compare HNSW/IVF indexing for embeddings vs downsampling/retention in TSDB.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-41',
            day: 41,
            week: 'W6',
            phaseId: 'sd-p4',
            title: 'Data Warehouses, Data Lakes & Lakehouses (OLTP vs OLAP)',
            task: 'Compare row-oriented vs columnar storage (Parquet/Iceberg).',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-42',
            day: 42,
            week: 'W6',
            phaseId: 'sd-p4',
            title: 'Sunday Revision Day',
            task: 'Review Sagas, CQRS, Event Sourcing & NoSQL selection matrix.',
            source: 'Sunday Revision',
            isRevision: true
          },
          {
            id: 'sd-43',
            day: 43,
            week: 'W7',
            phaseId: 'sd-p4',
            title: 'File, Block & Object Storage Internals',
            task: 'Contrast EBS (Block), EFS/NFS (File), and S3 (Object) durability & IOPS.',
            source: 'roadmap.sh',
            isRevision: false
          }
        ]
      },
      {
        id: 'sd-p5',
        title: 'Phase 5: Messaging, Cloud Patterns, Security & Observability (roadmap.sh)',
        subtitle: 'Kafka, Distributed Coordination, Auth, Observability & Multi-Region',
        topics: [
          {
            id: 'sd-44',
            day: 44,
            week: 'W7',
            phaseId: 'sd-p5',
            title: 'Kafka Architecture (Topics, Partitions, Consumer Groups, Offsets)',
            task: 'Trace ordering guarantees within a partition vs across partitions.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-45',
            day: 45,
            week: 'W7',
            phaseId: 'sd-p5',
            title: 'RabbitMQ vs Kafka (Push vs Pull, Retention, Routing)',
            task: 'Choose between AMQP smart-broker routing and Kafka append-only log.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-46',
            day: 46,
            week: 'W7',
            phaseId: 'sd-p5',
            title: 'Pub/Sub, Competing Consumers & Priority Queue Patterns',
            task: 'Design multi-tier priority queues without starving low-priority jobs.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-47',
            day: 47,
            week: 'W7',
            phaseId: 'sd-p5',
            title: 'Dead Letter Queues (DLQ) & Poison Pill Handling',
            task: 'Define retry thresholds, DLQ alerting & safe replay workflow.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-48',
            day: 48,
            week: 'W7',
            phaseId: 'sd-p5',
            title: 'Claim Check & Valet Key Patterns',
            task: 'Design large-payload upload using presigned URLs + message reference.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-49',
            day: 49,
            week: 'W7',
            phaseId: 'sd-p5',
            title: 'Sunday Revision Day',
            task: 'Revise Kafka internals & async messaging patterns.',
            source: 'Sunday Revision',
            isRevision: true
          },
          {
            id: 'sd-50',
            day: 50,
            week: 'W8',
            phaseId: 'sd-p5',
            title: 'Sidecar, Ambassador & Anti-Corruption Layer Patterns',
            task: 'Map cross-cutting concerns (logging, mTLS) to sidecar proxies.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-51',
            day: 51,
            week: 'W8',
            phaseId: 'sd-p5',
            title: 'Strangler Fig Pattern (Legacy Migration)',
            task: 'Plan incremental monolith-to-service cutover with traffic shadowing.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-52',
            day: 52,
            week: 'W8',
            phaseId: 'sd-p5',
            title: 'Geohash, Quadtrees & Spatial Indexing',
            task: 'Compare Geohash prefix queries vs Quadtree dynamic subdivision.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-53',
            day: 53,
            week: 'W8',
            phaseId: 'sd-p5',
            title: 'Distributed ID Generation (UUID, Snowflake, Ticket Server)',
            task: 'Break down the 64-bit Snowflake ID bit layout & clock-skew handling.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-54',
            day: 54,
            week: 'W8',
            phaseId: 'sd-p5',
            title: 'Distributed Locking (Redis Redlock, ZooKeeper, Leases)',
            task: 'Explain fencing tokens and why TTL-only locks can fail on GC pauses.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-55',
            day: 55,
            week: 'W8',
            phaseId: 'sd-p5',
            title: 'Leader Election & Consensus (Raft, Paxos Basics)',
            task: 'Trace Raft leader election, terms, and log replication quorum.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-56',
            day: 56,
            week: 'W8',
            phaseId: 'sd-p5',
            title: 'Sunday Revision Day',
            task: 'Revise Distributed IDs, Locking, Geohash & Raft consensus.',
            source: 'Sunday Revision',
            isRevision: true
          },
          {
            id: 'sd-57',
            day: 57,
            week: 'W9',
            phaseId: 'sd-p5',
            title: 'Security: AuthN vs AuthZ, OAuth 2.0, OIDC & JWT',
            task: 'Trace OAuth 2.0 Authorization Code + PKCE flow & JWT revocation.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-58',
            day: 58,
            week: 'W9',
            phaseId: 'sd-p5',
            title: 'Security: TLS/HTTPS, Encryption at Rest vs Transit, CORS/CSRF',
            task: 'Review TLS 1.3 handshake, KMS envelope encryption & SameSite cookies.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-59',
            day: 59,
            week: 'W9',
            phaseId: 'sd-p5',
            title: 'Observability: Structured Logging, Metrics, Distributed Tracing',
            task: 'Design correlation IDs, RED/USE metrics & OpenTelemetry spans.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-60',
            day: 60,
            week: 'W9',
            phaseId: 'sd-p5',
            title: 'SLI, SLO, SLA & Error Budgets',
            task: 'Calculate monthly error budget for 99.95% availability SLO.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-61',
            day: 61,
            week: 'W9',
            phaseId: 'sd-p5',
            title: 'Service Discovery, Service Mesh & Zero-Downtime Deploys',
            task: 'Compare Blue/Green, Canary & Rolling deployments with health probes.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-62',
            day: 62,
            week: 'W9',
            phaseId: 'sd-p5',
            title: 'Container Orchestration Basics (Docker & Kubernetes Architecture)',
            task: 'Map Control Plane (API Server, etcd, Scheduler) vs Worker Nodes.',
            source: 'roadmap.sh',
            isRevision: false
          },
          {
            id: 'sd-63',
            day: 63,
            week: 'W9',
            phaseId: 'sd-p5',
            title: 'Sunday Revision Day',
            task: 'Consolidate Security, Observability, SLOs & K8s notes.',
            source: 'Sunday Revision',
            isRevision: true
          },
          {
            id: 'sd-64',
            day: 64,
            week: 'W10',
            phaseId: 'sd-p5',
            title: 'Multi-Region Architecture & Disaster Recovery (RPO vs RTO)',
            task: 'Compare Backup/Restore, Pilot Light, Warm Standby & Active-Active.',
            source: 'roadmap.sh',
            isRevision: false
          }
        ]
      },
      {
        id: 'sd-p6',
        title: 'Phase 6: Real-World HLD Case Studies',
        subtitle: '1 full HLD case study/day with Sunday Revision every 7th day',
        topics: [
          {
            id: 'sd-65',
            day: 65,
            week: 'W10',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: URL Shortener (Bitly / TinyURL)',
            task: 'Design Base62 encoding, 301 vs 302 redirects, read-heavy caching & analytics.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-66',
            day: 66,
            week: 'W10',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Distributed Rate Limiter',
            task: 'Design Redis Lua atomic counters, rule sync & fail-open vs fail-closed.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-67',
            day: 67,
            week: 'W10',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Pastebin',
            task: 'Separate metadata DB from object storage, custom aliases & TTL cleanup.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-68',
            day: 68,
            week: 'W10',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Instagram News Feed',
            task: 'Design hybrid fan-out (write for normal users, read for celebrities).',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-69',
            day: 69,
            week: 'W10',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: WhatsApp Chat',
            task: 'Design WebSocket gateways, presence, 1:1/group delivery & offline sync.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-70',
            day: 70,
            week: 'W10',
            phaseId: 'sd-p6',
            title: 'Sunday Revision Day',
            task: 'Redraw Case Studies 1–5 from scratch & verify bottlenecks.',
            source: 'Sunday Revision',
            isRevision: true
          },
          {
            id: 'sd-71',
            day: 71,
            week: 'W11',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Notification System',
            task: 'Design multi-channel (Push/SMS/Email), templates, preferences & deduplication.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-72',
            day: 72,
            week: 'W11',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: YouTube Streaming',
            task: 'Design chunked upload, DAG transcoding pipeline, HLS/DASH & CDN edge.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-73',
            day: 73,
            week: 'W11',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Uber/Ola Ride Matching',
            task: 'Design Geohash/H3 driver location updates, dispatch lock & ETA service.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-74',
            day: 74,
            week: 'W11',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: BookMyShow Ticket Booking',
            task: 'Design seat-hold TTL locking, concurrency control & payment webhook flow.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-75',
            day: 75,
            week: 'W11',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: UPI Distributed Payment System',
            task: 'Design idempotent payment execution, ledger consistency & reconciliation.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-76',
            day: 76,
            week: 'W11',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Search Autocomplete (Typeahead)',
            task: 'Design Trie sharding, top-k caching, offline aggregation & <50ms latency.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-77',
            day: 77,
            week: 'W11',
            phaseId: 'sd-p6',
            title: 'Sunday Revision Day',
            task: 'Review Case Studies 6–11 & compare concurrency/locking choices.',
            source: 'Sunday Revision',
            isRevision: true
          },
          {
            id: 'sd-78',
            day: 78,
            week: 'W12',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Web Crawler & Task Scheduler',
            task: 'Design URL frontier, politeness, Bloom filter dedup & distributed cron.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-79',
            day: 79,
            week: 'W12',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Google Drive File Sync',
            task: 'Design block-level chunking, delta sync, conflict resolution & metadata DB.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-80',
            day: 80,
            week: 'W12',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Zomato/Swiggy Live Tracking',
            task: 'Design high-frequency GPS ingestion, map-matching & fan-out to customer.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-81',
            day: 81,
            week: 'W12',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Distributed Metrics & Logging',
            task: 'Design agent collection, Kafka buffering, time-series rollup & alerting.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-82',
            day: 82,
            week: 'W12',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Real-Time Leaderboard',
            task: 'Design Redis Sorted Sets, sharded top-K aggregation & tie-breaking.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-83',
            day: 83,
            week: 'W12',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Proximity / Maps Search',
            task: 'Design Quadtree/Geohash spatial index, read-heavy replica caching & ranking.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-84',
            day: 84,
            week: 'W12',
            phaseId: 'sd-p6',
            title: 'Sunday Revision Day',
            task: 'Review Case Studies 12–17 & practice 5-minute verbal walkthroughs.',
            source: 'Sunday Revision',
            isRevision: true
          },
          {
            id: 'sd-85',
            day: 85,
            week: 'W13',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Collaborative Editor (Google Docs)',
            task: 'Compare OT vs CRDTs, WebSocket rooms, snapshotting & presence cursors.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-86',
            day: 86,
            week: 'W13',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: E-Commerce Flash Sale',
            task: 'Design virtual waiting room, Redis inventory decrement & async order queue.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-87',
            day: 87,
            week: 'W13',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Email Service (Gmail)',
            task: 'Design SMTP ingestion, spam pipeline, IMAP/sync & attachment dedup.',
            source: 'HLD Case Study',
            isRevision: false
          },
          {
            id: 'sd-88',
            day: 88,
            week: 'W13',
            phaseId: 'sd-p6',
            title: 'HLD Case Study: Digital Wallet & Double-Entry Ledger',
            task: 'Design immutable ledger entries, pessimistic/optimistic locks & audits.',
            source: 'HLD Case Study',
            isRevision: false
          }
        ]
      },
      {
        id: 'sd-p7',
        title: 'Phase 7: AI System Design & Final Mocks (Up to Day 100)',
        subtitle: 'AI Infrastructure, Timed 45-Min Mocks & Master Portfolio',
        topics: [
          {
            id: 'sd-89',
            day: 89,
            week: 'W13',
            phaseId: 'sd-p7',
            title: 'LLM Inference & Semantic Caching Gateway',
            task: 'Design token-rate limiting, prompt caching, fallback routing & streaming SSE.',
            source: 'AI System Design',
            isRevision: false
          },
          {
            id: 'sd-90',
            day: 90,
            week: 'W13',
            phaseId: 'sd-p7',
            title: 'Multi-Agent Orchestrator Architecture (State, Sandboxing, HITL)',
            task: 'Design durable workflow state, isolated code sandboxes & approval gates.',
            source: 'AI System Design',
            isRevision: false
          },
          {
            id: 'sd-91',
            day: 91,
            week: 'W13',
            phaseId: 'sd-p7',
            title: 'Sunday Revision Day',
            task: 'Review Case Studies 18–21 + LLM Gateway & Orchestrator designs.',
            source: 'Sunday Revision',
            isRevision: true
          },
          {
            id: 'sd-92',
            day: 92,
            week: 'W14',
            phaseId: 'sd-p7',
            title: 'Agentic Memory & Context Management at Scale',
            task: 'Design short-term session store, episodic summarization & semantic recall.',
            source: 'AI System Design',
            isRevision: false
          },
          {
            id: 'sd-93',
            day: 93,
            week: 'W14',
            phaseId: 'sd-p7',
            title: 'RAG & Hybrid Search at Scale (BM25 + Vector + Reranking)',
            task: 'Design ingestion chunking, Reciprocal Rank Fusion & cross-encoder rerank.',
            source: 'AI System Design',
            isRevision: false
          },
          {
            id: 'sd-94',
            day: 94,
            week: 'W14',
            phaseId: 'sd-p7',
            title: 'Mock Design 1: Random Core HLD (Timed 45-min Solo)',
            task: 'Run strict 45-min timer: Requirements -> Estimation -> HLD -> Deep Dive.',
            source: 'AI System Design',
            isRevision: false
          },
          {
            id: 'sd-95',
            day: 95,
            week: 'W14',
            phaseId: 'sd-p7',
            title: 'Mock Design 2: Data-Heavy System (Timed 45-min Solo)',
            task: 'Focus on partitioning, indexing, OLTP/OLAP split & backpressure.',
            source: 'AI System Design',
            isRevision: false
          },
          {
            id: 'sd-96',
            day: 96,
            week: 'W14',
            phaseId: 'sd-p7',
            title: 'Mock Design 3: Consistency-Heavy System (Timed 45-min Solo)',
            task: 'Focus on distributed locks, idempotency, sagas & failure recovery.',
            source: 'AI System Design',
            isRevision: false
          },
          {
            id: 'sd-97',
            day: 97,
            week: 'W14',
            phaseId: 'sd-p7',
            title: 'Mock Design 4: Agentic AI End-to-End (Timed 45-min Solo)',
            task: 'Design full production AI system with evals, guardrails, memory & cost caps.',
            source: 'AI System Design',
            isRevision: false
          },
          {
            id: 'sd-98',
            day: 98,
            week: 'W14',
            phaseId: 'sd-p7',
            title: 'Sunday Revision Day',
            task: 'Critique Mock Designs 1–4 & patch every identified knowledge gap.',
            source: 'Sunday Revision',
            isRevision: true
          },
          {
            id: 'sd-99',
            day: 99,
            week: 'W15',
            phaseId: 'sd-p7',
            title: 'Final Revision: Master Cheat Sheet & Trade-Off Matrix',
            task: 'Compile 1-page reference of numbers, DB choices, caching & messaging rules.',
            source: 'AI System Design',
            isRevision: false
          },
          {
            id: 'sd-100',
            day: 100,
            week: 'W15',
            phaseId: 'sd-p7',
            title: 'Final Revision: Diagram Portfolio & 100-Day Capstone',
            task: 'Organize all HLD diagrams & notes into a clean interview-ready portfolio.',
            source: 'Sunday Revision',
            isRevision: true
          }
        ]
      }
    ]
  },

  pythonAi: {
    id: 'pythonAi',
    label: 'Python & Agentic AI Plan',
    shortLabel: 'Python & Agentic AI',
    subtitle: '42-Day Plan: Python Bridge, Andrew Ng Agentic AI, Framework-Free Build & Kaggle Intensive',
    phases: [
      {
        id: 'py-p1',
        title: 'Phase 1: Python Bridge — No AI (Week 1)',
        subtitle: 'Core Python, Pydantic, Async HTTP & CLI Project before touching LLMs',
        topics: [
          {
            id: 'py-1',
            day: 1,
            week: 'W1',
            phaseId: 'py-p1',
            title: 'Core Syntax & Data Structures (lists, dicts, sets, tuples, try/except)',
            task: 'Drill: Extract nested mock JSON values safely with .get().',
            source: 'Python Bridge',
            isRevision: false
          },
          {
            id: 'py-2',
            day: 2,
            week: 'W1',
            phaseId: 'py-p1',
            title: 'Functions (*args, **kwargs), Decorators, venv & pip',
            task: 'Task: Write a @timer decorator & set up clean virtual env.',
            source: 'Python Bridge',
            isRevision: false
          },
          {
            id: 'py-3',
            day: 3,
            week: 'W1',
            phaseId: 'py-p1',
            title: 'Type Hints & Pydantic BaseModel Validation',
            task: 'Task: Define a ToolCall model & test valid vs invalid JSON.',
            source: 'Python Bridge',
            isRevision: false
          },
          {
            id: 'py-4',
            day: 4,
            week: 'W1',
            phaseId: 'py-p1',
            title: 'REST APIs (httpx/requests), json.loads & .env (python-dotenv)',
            task: 'Task: Fetch data from GitHub or Open-Meteo API safely.',
            source: 'Python Bridge',
            isRevision: false
          },
          {
            id: 'py-5',
            day: 5,
            week: 'W1',
            phaseId: 'py-p1',
            title: 'Async Python (async/await & asyncio.gather)',
            task: 'Task: Fetch 3–4 URLs concurrently & compare runtime.',
            source: 'Python Bridge',
            isRevision: false
          },
          {
            id: 'py-6',
            day: 6,
            week: 'W1',
            phaseId: 'py-p1',
            title: 'Hands-On Non-AI Project: CLI Tracker App',
            task: 'Build CLI Tracker: async httpx + Pydantic + try/except + JSON log.',
            source: 'Python Bridge',
            isRevision: false
          },
          {
            id: 'py-7',
            day: 7,
            week: 'W1',
            phaseId: 'py-p1',
            title: 'Sunday Revision & Environment Check',
            task: 'Push project to GitHub (.env ignored); verify Jupyter/VS Code.',
            source: 'Sunday Revision',
            isRevision: true
          }
        ]
      },
      {
        id: 'py-p2',
        title: "Phase 2: Andrew Ng's Agentic AI Course (Weeks 2–3)",
        subtitle: 'Reflection, Tool Use, Planning, Multi-Agent & Systematic Evals',
        resourceUrl: 'https://www.deeplearning.ai/courses/agentic-ai',
        resourceLabel: 'Open Course ↗',
        topics: [
          {
            id: 'py-8',
            day: 8,
            week: 'W2',
            phaseId: 'py-p2',
            title: 'Intro to Agentic Workflows & When to Use Agents',
            task: 'Map deterministic workflows vs autonomous agentic loops.',
            source: 'Andrew Ng',
            isRevision: false
          },
          {
            id: 'py-9',
            day: 9,
            week: 'W2',
            phaseId: 'py-p2',
            title: 'Reflection Pattern (Concept & Prompting)',
            task: 'Rebuild draft → critique loop in pure Python.',
            source: 'Andrew Ng',
            isRevision: false
          },
          {
            id: 'py-10',
            day: 10,
            week: 'W2',
            phaseId: 'py-p2',
            title: 'Reflection Pattern (Code/Iteration Cap)',
            task: 'Add max-iteration cap & strict rubric.',
            source: 'Andrew Ng',
            isRevision: false
          },
          {
            id: 'py-11',
            day: 11,
            week: 'W2',
            phaseId: 'py-p2',
            title: 'Tool Use (Function Calling Mechanics)',
            task: 'Write typed functions + JSON/Pydantic tool schemas.',
            source: 'Andrew Ng',
            isRevision: false
          },
          {
            id: 'py-12',
            day: 12,
            week: 'W2',
            phaseId: 'py-p2',
            title: 'Tool Use (Execution Loop & Error Handling)',
            task: 'Parse call, execute safely, return result to history.',
            source: 'Andrew Ng',
            isRevision: false
          },
          {
            id: 'py-13',
            day: 13,
            week: 'W2',
            phaseId: 'py-p2',
            title: 'Code Execution & External APIs/DBs',
            task: 'Test safe tool execution with mocked DB/API calls.',
            source: 'Andrew Ng',
            isRevision: false
          },
          {
            id: 'py-14',
            day: 14,
            week: 'W2',
            phaseId: 'py-p2',
            title: 'Sunday Revision',
            task: 'Review Reflection + Tool Use scripts; redraw agent loop.',
            source: 'Sunday Revision',
            isRevision: true
          },
          {
            id: 'py-15',
            day: 15,
            week: 'W3',
            phaseId: 'py-p2',
            title: 'Planning Pattern (Plan-and-Solve Basics)',
            task: 'Break complex goal into structured step list.',
            source: 'Andrew Ng',
            isRevision: false
          },
          {
            id: 'py-16',
            day: 16,
            week: 'W3',
            phaseId: 'py-p2',
            title: 'Planning Pattern (Multi-Step Execution)',
            task: 'Execute plan steps sequentially & handle failures.',
            source: 'Andrew Ng',
            isRevision: false
          },
          {
            id: 'py-17',
            day: 17,
            week: 'W3',
            phaseId: 'py-p2',
            title: 'Multi-Agent Workflows & Handoffs',
            task: 'Read Anthropic\'s "Building Effective Agents" + lecture.',
            source: 'Andrew Ng',
            isRevision: false
          },
          {
            id: 'py-18',
            day: 18,
            week: 'W3',
            phaseId: 'py-p2',
            title: 'Component-Level Evals (Designing Eval Sets)',
            task: 'Create 15–20 edge-case test inputs.',
            source: 'Andrew Ng',
            isRevision: false
          },
          {
            id: 'py-19',
            day: 19,
            week: 'W3',
            phaseId: 'py-p2',
            title: 'Systematic Error Analysis',
            task: 'Log failures: bad tool choice vs bad args vs hallucination.',
            source: 'Andrew Ng',
            isRevision: false
          },
          {
            id: 'py-20',
            day: 20,
            week: 'W3',
            phaseId: 'py-p2',
            title: 'Latency, Cost Optimization & Course Wrap-Up',
            task: 'Fix weakest component found in error analysis.',
            source: 'Andrew Ng',
            isRevision: false
          },
          {
            id: 'py-21',
            day: 21,
            week: 'W3',
            phaseId: 'py-p2',
            title: 'Sunday Revision',
            task: 'Summarize all 4 patterns + eval metrics on 1 cheat sheet.',
            source: 'Sunday Revision',
            isRevision: true
          }
        ]
      },
      {
        id: 'py-p3',
        title: 'Phase 3: Revision & Framework-Free Build (Week 4)',
        subtitle: 'Build a complete production-style mini-agent from scratch in pure Python',
        topics: [
          {
            id: 'py-22',
            day: 22,
            week: 'W4',
            phaseId: 'py-p3',
            title: 'Re-read Weeks 1–3 Notes & Spec Mini-Agent',
            task: 'Write clear spec (e.g., PR/notes reviewer) with tools & stop conditions.',
            source: 'Framework-Free Build',
            isRevision: false
          },
          {
            id: 'py-23',
            day: 23,
            week: 'W4',
            phaseId: 'py-p3',
            title: 'Build Core Loop & Local File Reader',
            task: 'Implement loop with max steps + timeout cap.',
            source: 'Framework-Free Build',
            isRevision: false
          },
          {
            id: 'py-24',
            day: 24,
            week: 'W4',
            phaseId: 'py-p3',
            title: 'Add 2 Tools + Pydantic Schemas & Clean Error Responses',
            task: 'Validate tool inputs strictly and return structured errors to the model.',
            source: 'Framework-Free Build',
            isRevision: false
          },
          {
            id: 'py-25',
            day: 25,
            week: 'W4',
            phaseId: 'py-p3',
            title: 'Add 1-Pass Reflection Verification Before Returning Output',
            task: 'Verify completeness & accuracy against spec before final response.',
            source: 'Framework-Free Build',
            isRevision: false
          },
          {
            id: 'py-26',
            day: 26,
            week: 'W4',
            phaseId: 'py-p3',
            title: 'Refactor: Structured Logging, Retries & Exponential Backoff',
            task: 'Add JSON logs for every step, tool call, latency & transient retries.',
            source: 'Framework-Free Build',
            isRevision: false
          },
          {
            id: 'py-27',
            day: 27,
            week: 'W4',
            phaseId: 'py-p3',
            title: 'Test Against 10 Real Inputs & Document Gaps',
            task: 'Run 10 real inputs & document Memory, HITL, and Guardrail gaps.',
            source: 'Framework-Free Build',
            isRevision: false
          },
          {
            id: 'py-28',
            day: 28,
            week: 'W4',
            phaseId: 'py-p3',
            title: 'Sunday Revision',
            task: 'Clean up GitHub repo; prep for Kaggle 5-Day Intensive.',
            source: 'Sunday Revision',
            isRevision: true
          }
        ]
      },
      {
        id: 'py-p4',
        title: 'Phase 4: Google × Kaggle 5-Day Intensive, Guardrails & Production (Weeks 5–6)',
        subtitle: 'MCP, Context Engineering, Memory, Guardrails, Observability & A2A',
        resourceUrl: 'https://www.kaggle.com/learn-guide/5-day-agents',
        resourceLabel: 'Open Kaggle Guide ↗',
        topics: [
          {
            id: 'py-29',
            day: 29,
            week: 'W5',
            phaseId: 'py-p4',
            title: 'Kaggle Day 1 (Part 1): Agent Fundamentals & Topologies',
            task: 'Compare Supervisor/Worker vs Peer Handoffs.',
            source: 'Kaggle',
            isRevision: false
          },
          {
            id: 'py-30',
            day: 30,
            week: 'W5',
            phaseId: 'py-p4',
            title: 'Kaggle Day 1 (Part 2): Multi-Agent Architecture Codelab',
            task: 'Complete multi-agent codelab & trace inter-agent state.',
            source: 'Kaggle',
            isRevision: false
          },
          {
            id: 'py-31',
            day: 31,
            week: 'W5',
            phaseId: 'py-p4',
            title: 'Kaggle Day 2 (Part 1): Tool Design & MCP (Model Context Protocol)',
            task: 'Study MCP server/client contract, resources & tool descriptions.',
            source: 'Kaggle',
            isRevision: false
          },
          {
            id: 'py-32',
            day: 32,
            week: 'W5',
            phaseId: 'py-p4',
            title: 'Kaggle Day 2 (Part 2): Long-Running Ops & HITL Approval Gates',
            task: 'Design pause/resume checkpoints for high-impact tool calls.',
            source: 'Kaggle',
            isRevision: false
          },
          {
            id: 'py-33',
            day: 33,
            week: 'W5',
            phaseId: 'py-p4',
            title: 'Kaggle Day 3 (Part 1): Context Engineering & Sessions',
            task: 'Implement sliding context window & session compaction strategy.',
            source: 'Kaggle',
            isRevision: false
          },
          {
            id: 'py-34',
            day: 34,
            week: 'W5',
            phaseId: 'py-p4',
            title: 'Kaggle Day 3 (Part 2): Long-Term Memory (Short-term vs Episodic vs Semantic)',
            task: 'Map what belongs in session state vs vector/graph long-term memory.',
            source: 'Kaggle',
            isRevision: false
          },
          {
            id: 'py-35',
            day: 35,
            week: 'W5',
            phaseId: 'py-p4',
            title: 'Sunday Revision',
            task: 'Sketch memory + MCP architecture diagram.',
            source: 'Sunday Revision',
            isRevision: true
          },
          {
            id: 'py-36',
            day: 36,
            week: 'W6',
            phaseId: 'py-p4',
            title: 'Kaggle Day 4 (Part 1): Guardrails & Prompt-Injection Defense',
            task: 'Add input/output validation, least-privilege tools & injection checks.',
            source: 'Kaggle',
            isRevision: false
          },
          {
            id: 'py-37',
            day: 37,
            week: 'W6',
            phaseId: 'py-p4',
            title: 'Kaggle Day 4 (Part 2): Observability, Tracing (Langfuse/OTel) & Sandboxing (Docker/E2B)',
            task: 'Trace full agent trajectory & isolate untrusted execution.',
            source: 'Kaggle',
            isRevision: false
          },
          {
            id: 'py-38',
            day: 38,
            week: 'W6',
            phaseId: 'py-p4',
            title: 'Kaggle Day 5 (Part 1): A2A (Agent-to-Agent) Protocol',
            task: 'Review Agent Cards, task lifecycle & cross-service delegation.',
            source: 'Kaggle',
            isRevision: false
          },
          {
            id: 'py-39',
            day: 39,
            week: 'W6',
            phaseId: 'py-p4',
            title: 'Kaggle Day 5 (Part 2): Prototype-to-Production Deployment & Cost Caps',
            task: 'Define per-run token budgets, rate limits & fallback models.',
            source: 'Kaggle',
            isRevision: false
          },
          {
            id: 'py-40',
            day: 40,
            week: 'W6',
            phaseId: 'py-p4',
            title: 'Upgrade Week 4 Agent: Add Persistent Memory + 1 Guardrail / HITL Gate',
            task: 'Extend your framework-free agent with saved memory and human approval.',
            source: 'Kaggle',
            isRevision: false
          },
          {
            id: 'py-41',
            day: 41,
            week: 'W6',
            phaseId: 'py-p4',
            title: 'Upgrade Week 4 Agent: Add Tracing & Run 15-Case Trajectory Eval',
            task: 'Instrument traces and score all 15 test trajectories end-to-end.',
            source: 'Kaggle',
            isRevision: false
          },
          {
            id: 'py-42',
            day: 42,
            week: 'W6',
            phaseId: 'py-p4',
            title: 'Sunday Revision & 42-Day Retrospective',
            task: 'Plan next advanced build.',
            source: 'Sunday Revision',
            isRevision: true
          }
        ]
      }
    ]
  }
};

const BEGINNER_PYTHON_PHASES = [
  {
    id: 'beg-p1',
    title: 'Beginner Phase 1: Python Basics to LLM-Ready Python (Weeks 1–2)',
    subtitle: 'Core Python, Data Structures, JSON, APIs & Pydantic before touching LLMs',
    topics: [
      {
        id: 'beg-1',
        day: 1,
        week: 'Pre-W1',
        phaseId: 'beg-p1',
        title: 'Python Setup, Variables, Data Types & Basic I/O',
        task: 'Install Python + VS Code; practice int, float, str, bool & input/print.',
        source: 'Beginner Python',
        isRevision: false
      },
      {
        id: 'beg-2',
        day: 2,
        week: 'Pre-W1',
        phaseId: 'beg-p1',
        title: 'Control Flow: if / elif / else, for & while Loops',
        task: 'Solve 5 loop + conditional logic drills (break, continue, range).',
        source: 'Beginner Python',
        isRevision: false
      },
      {
        id: 'beg-3',
        day: 3,
        week: 'Pre-W1',
        phaseId: 'beg-p1',
        title: 'Functions, Parameters, Return Values & f-strings',
        task: 'Write reusable functions and build clean prompt-template f-strings.',
        source: 'Beginner Python',
        isRevision: false
      },
      {
        id: 'beg-4',
        day: 4,
        week: 'Pre-W1',
        phaseId: 'beg-p1',
        title: 'Lists, Tuples & List Comprehensions',
        task: 'Filter and transform mock document chunks using list comprehensions.',
        source: 'Beginner Python',
        isRevision: false
      },
      {
        id: 'beg-5',
        day: 5,
        week: 'Pre-W1',
        phaseId: 'beg-p1',
        title: 'Dictionaries, Sets & Nested JSON Navigation',
        task: 'Extract nested LLM API response fields safely using .get() and dict loops.',
        source: 'Beginner Python',
        isRevision: false
      },
      {
        id: 'beg-6',
        day: 6,
        week: 'Pre-W2',
        phaseId: 'beg-p1',
        title: 'File I/O (with open), CSV/Text Reading & json.loads/dumps',
        task: 'Load a local .txt / .json file and parse records cleanly.',
        source: 'Beginner Python',
        isRevision: false
      },
      {
        id: 'beg-7',
        day: 7,
        week: 'Pre-W2',
        phaseId: 'beg-p1',
        title: 'Error Handling (try / except / finally) & Logging',
        task: 'Wrap file & API calls in try/except with clear fallback messages.',
        source: 'Beginner Python',
        isRevision: false
      },
      {
        id: 'beg-8',
        day: 8,
        week: 'Pre-W2',
        phaseId: 'beg-p1',
        title: 'Virtual Environments (venv), pip & .env Secrets (python-dotenv)',
        task: 'Create a clean venv, install packages, and load API keys from .env.',
        source: 'Beginner Python',
        isRevision: false
      },
      {
        id: 'beg-9',
        day: 9,
        week: 'Pre-W2',
        phaseId: 'beg-p1',
        title: 'Calling REST APIs (requests / httpx) & Parsing Responses',
        task: 'Fetch live data from a public REST API and handle HTTP status codes.',
        source: 'Beginner Python',
        isRevision: false
      },
      {
        id: 'beg-10',
        day: 10,
        week: 'Pre-W2',
        phaseId: 'beg-p1',
        title: 'Type Hints, Pydantic BaseModel & Async Basics (async / await)',
        task: 'Define a Pydantic schema for structured LLM outputs and run an async fetch.',
        source: 'Beginner Python',
        isRevision: false
      }
    ]
  },
  {
    id: 'beg-p2',
    title: 'Beginner Phase 2: CampusX — LangChain & RAG (Week 3)',
    subtitle: 'Models, Prompts, Chains, Vector Stores, Retrievers & End-to-End RAG (Verified in Playlist)',
    resourceUrl: 'https://www.youtube.com/@campusx-official/playlists',
    resourceLabel: 'Open CampusX Playlists ↗',
    topics: [
      {
        id: 'beg-11',
        day: 11,
        week: 'Pre-W3',
        phaseId: 'beg-p2',
        title: 'CampusX LangChain: LLM/Chat Models, Prompt Templates & Structured Output',
        task: 'Follow CampusX "Generative AI using LangChain" intro videos and test prompts.',
        source: 'CampusX LangChain',
        isRevision: false
      },
      {
        id: 'beg-12',
        day: 12,
        week: 'Pre-W3',
        phaseId: 'beg-p2',
        title: 'CampusX LangChain: Chains, Runnables & Output Parsers',
        task: 'Build sequential and parallel LCEL runnable chains.',
        source: 'CampusX LangChain',
        isRevision: false
      },
      {
        id: 'beg-13',
        day: 13,
        week: 'Pre-W3',
        phaseId: 'beg-p2',
        title: 'CampusX LangChain: Document Loaders, Text Splitters & Embeddings',
        task: 'Load PDFs, chunk with RecursiveCharacterTextSplitter, and generate embeddings.',
        source: 'CampusX LangChain',
        isRevision: false
      },
      {
        id: 'beg-14',
        day: 14,
        week: 'Pre-W3',
        phaseId: 'beg-p2',
        title: 'CampusX LangChain: Vector Stores (FAISS / Chroma), Retrievers & RAG Chatbot',
        task: 'Build the end-to-end RAG chatbot from the CampusX LangChain playlist.',
        source: 'CampusX LangChain',
        isRevision: false
      }
    ]
  },
  {
    id: 'beg-p3',
    title: 'Beginner Phase 3: CampusX — LangGraph & Mini Project (Week 4)',
    subtitle: 'Stateful Workflows, Memory, Tools & Capstone Project before Andrew Ng',
    resourceUrl: 'https://www.youtube.com/@campusx-official/playlists',
    resourceLabel: 'Open CampusX Playlists ↗',
    topics: [
      {
        id: 'beg-15',
        day: 15,
        week: 'Pre-W4',
        phaseId: 'beg-p3',
        title: 'CampusX LangGraph: StateGraph, Sequential & Conditional Workflows',
        task: 'Follow CampusX "Agentic AI using LangGraph" and build branching graph nodes.',
        source: 'CampusX LangGraph',
        isRevision: false
      },
      {
        id: 'beg-16',
        day: 16,
        week: 'Pre-W4',
        phaseId: 'beg-p3',
        title: 'CampusX LangGraph: Iterative Loops, Persistence & Memory',
        task: 'Add SQLite/in-memory checkpointing and multi-turn conversation state.',
        source: 'CampusX LangGraph',
        isRevision: false
      },
      {
        id: 'beg-17',
        day: 17,
        week: 'Pre-W4',
        phaseId: 'beg-p3',
        title: 'CampusX LangGraph: Tool Calling, Human-in-the-Loop & RAG Integration',
        task: 'Connect custom Python tools and add an approval gate inside LangGraph.',
        source: 'CampusX LangGraph',
        isRevision: false
      },
      {
        id: 'beg-18',
        day: 18,
        week: 'Pre-W4',
        phaseId: 'beg-p3',
        title: 'Beginner Capstone Project: PDF RAG Assistant or Multi-Step Research Agent',
        task: 'Build a small end-to-end project using LangChain RAG + LangGraph and push to GitHub.',
        source: 'Beginner Project',
        isRevision: false
      }
    ]
  }
];
