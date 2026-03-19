export const services = [
  { id: 1, name: 'api-gateway', tech: 'node', status: 'healthy', latency: 12, uptime: 99.99, desc: 'API Gateway / Load Balancer', replicas: 3, cpu: 28, mem: 41 },
  { id: 2, name: 'auth-service', tech: 'java', status: 'warning', latency: 248, uptime: 97.2, desc: 'OAuth2 / JWT Authentication', replicas: 3, cpu: 78, mem: 81 },
  { id: 3, name: 'user-service', tech: 'java', status: 'healthy', latency: 34, uptime: 99.95, desc: 'User Profile Management', replicas: 4, cpu: 32, mem: 48 },
  { id: 4, name: 'order-service', tech: 'java', status: 'healthy', latency: 56, uptime: 99.91, desc: 'Order Processing Engine', replicas: 5, cpu: 44, mem: 62 },
  { id: 5, name: 'notification-svc', tech: 'node', status: 'healthy', latency: 22, uptime: 99.87, desc: 'Email / SMS Notifications', replicas: 2, cpu: 18, mem: 30 },
  { id: 6, name: 'analytics-svc', tech: 'python', status: 'healthy', latency: 88, uptime: 99.80, desc: 'Data Analytics & Reporting', replicas: 2, cpu: 61, mem: 74 },
  { id: 7, name: 'payment-service', tech: 'java', status: 'healthy', latency: 145, uptime: 99.99, desc: 'Payment Processing (PCI-DSS)', replicas: 3, cpu: 28, mem: 55 },
  { id: 8, name: 'search-service', tech: 'go', status: 'healthy', latency: 18, uptime: 99.98, desc: 'Elasticsearch Search API', replicas: 3, cpu: 22, mem: 38 },
  { id: 9, name: 'file-service', tech: 'node', status: 'healthy', latency: 67, uptime: 99.70, desc: 'Object Storage / S3', replicas: 2, cpu: 15, mem: 29 },
  { id: 10, name: 'frontend-app', tech: 'react', status: 'healthy', latency: 8, uptime: 99.99, desc: 'React SPA — CDN Served', replicas: 1, cpu: 5, mem: 12 },
  { id: 11, name: 'report-service', tech: 'python', status: 'healthy', latency: 320, uptime: 99.60, desc: 'Async Report Generation', replicas: 2, cpu: 55, mem: 68 },
  { id: 12, name: 'config-service', tech: 'java', status: 'healthy', latency: 9, uptime: 100, desc: 'Spring Cloud Config Server', replicas: 2, cpu: 8, mem: 22 },
  { id: 13, name: 'audit-service', tech: 'go', status: 'critical', latency: 0, uptime: 0, desc: 'Audit Log Aggregator', replicas: 2, cpu: 0, mem: 0 },
];

export const endpoints = [
  { endpoint: '/api/v2/auth/token', method: 'POST', latency: 248, rpm: 1420, errorRate: 3.2, status: 'warning', service: 'auth-service' },
  { endpoint: '/api/v2/users/{id}', method: 'GET', latency: 34, rpm: 3100, errorRate: 0.1, status: 'success', service: 'user-service' },
  { endpoint: '/api/v2/orders', method: 'POST', latency: 56, rpm: 890, errorRate: 0.3, status: 'success', service: 'order-service' },
  { endpoint: '/api/v2/payments/charge', method: 'POST', latency: 145, rpm: 432, errorRate: 0.0, status: 'success', service: 'payment-service' },
  { endpoint: '/api/v2/search', method: 'GET', latency: 18, rpm: 5800, errorRate: 0.0, status: 'success', service: 'search-service' },
  { endpoint: '/api/v2/reports/gen', method: 'POST', latency: 320, rpm: 44, errorRate: 1.1, status: 'success', service: 'report-service' },
  { endpoint: '/api/v2/audit/logs', method: 'GET', latency: 0, rpm: 0, errorRate: 100, status: 'failed', service: 'audit-service' },
];

export const deployments = [
  { service: 'user-service', version: 'v3.4.1', env: 'production', status: 'success', time: '2m ago', author: 'j.smith' },
  { service: 'auth-service', version: 'v2.1.8', env: 'staging', status: 'running', time: '8m ago', author: 'a.chen' },
  { service: 'order-service', version: 'v5.0.0', env: 'production', status: 'success', time: '1h ago', author: 'r.patel' },
  { service: 'audit-service', version: 'v1.9.3', env: 'production', status: 'failed', time: '3h ago', author: 'k.jones' },
  { service: 'analytics-svc', version: 'v4.2.0', env: 'staging', status: 'success', time: '5h ago', author: 'j.smith' },
  { service: 'frontend-app', version: 'v8.1.2', env: 'production', status: 'success', time: '6h ago', author: 'a.chen' },
];

export const pipelineSteps = [
  { label: 'Code Commit', icon: '📝', status: 'done' },
  { label: 'Unit Tests', icon: '🧪', status: 'done' },
  { label: 'Build Docker', icon: '🐳', status: 'done' },
  { label: 'SAST Scan', icon: '🔍', status: 'done' },
  { label: 'Deploy Staging', icon: '🚀', status: 'running' },
  { label: 'Integration Tests', icon: '✅', status: 'pending' },
  { label: 'Prod Release', icon: '🌐', status: 'pending' },
];

export const regions = [
  { flag: '🇺🇸', name: 'us-east-1', provider: 'IBM Cloud / AWS', latency: 12, color: '#22c55e' },
  { flag: '🇩🇪', name: 'eu-central-1', provider: 'IBM Cloud / Azure', latency: 67, color: '#00d4ff' },
  { flag: '🇸🇬', name: 'ap-southeast-1', provider: 'IBM Cloud / GCP', latency: 142, color: '#f59e0b' },
];

export const requestHistory = [
  { hour: '00:00', requests: 420, errors: 8 },
  { hour: '02:00', requests: 310, errors: 4 },
  { hour: '04:00', requests: 280, errors: 3 },
  { hour: '06:00', requests: 510, errors: 12 },
  { hour: '08:00', requests: 1800, errors: 22 },
  { hour: '10:00', requests: 2400, errors: 18 },
  { hour: '12:00', requests: 3100, errors: 31 },
  { hour: '14:00', requests: 4100, errors: 28 },
  { hour: '16:00', requests: 3800, errors: 20 },
  { hour: '18:00', requests: 2900, errors: 15 },
  { hour: '20:00', requests: 2100, errors: 10 },
  { hour: '22:00', requests: 1600, errors: 8 },
];

export const logPool = [
  { level: 'ok', svc: 'api-gateway', msg: 'Health check passed — all upstream routes responding' },
  { level: 'warn', svc: 'auth-service', msg: 'High latency detected: 248ms avg (threshold: 200ms)' },
  { level: 'info', svc: 'user-service', msg: 'Cache miss rate 4.2% — within acceptable bounds' },
  { level: 'error', svc: 'audit-service', msg: 'Pod CrashLoopBackOff — OOMKilled (memory limit exceeded)' },
  { level: 'info', svc: 'k8s-scheduler', msg: 'Scaling order-service from 3 to 5 replicas due to CPU pressure' },
  { level: 'ok', svc: 'payment-service', msg: 'PCI-DSS encryption check passed — all tokens valid' },
  { level: 'info', svc: 'argocd', msg: 'Sync triggered for user-service v3.4.1 — deploying to production' },
  { level: 'warn', svc: 'mongodb', msg: 'Replica lag 1.8s on secondary node ap-southeast-1' },
  { level: 'ok', svc: 'vault', msg: 'Secrets rotation completed for 14 services' },
  { level: 'info', svc: 'istio', msg: 'mTLS certificate renewed — expires 2025-06-15' },
  { level: 'info', svc: 'istio', msg: 'Traffic split: 90% v3.4.1, 10% v3.4.2 (canary)' },
  { level: 'ok', svc: 'argocd', msg: 'Deployment user-service v3.4.1 healthy — 4/4 pods ready' },
  { level: 'warn', svc: 'kafka', msg: 'Consumer lag on topic order.events: 1,204 messages' },
  { level: 'info', svc: 'prometheus', msg: 'Scraping metrics from 13 targets — all reachable' },
];

export const techStack = [
  {
    layer: 'FRONTEND LAYER', icon: '🖥️', color: '#00d4ff',
    desc: 'Single-page application built with React 18 and Angular components. Uses CSS3/HTML5 for responsive design. State management via Redux Toolkit with RTK Query.',
    techs: ['React 18', 'Angular 17', 'CSS3 / HTML5', 'Redux Toolkit', 'TypeScript'],
  },
  {
    layer: 'BACKEND LAYER', icon: '⚙️', color: '#22c55e',
    desc: 'Java/Spring Boot microservices exposed as REST APIs. Each service owns its data domain. Groovy scripts for ETL pipelines. JEE-based enterprise service bus for legacy integration.',
    techs: ['Java 17 / JEE', 'Spring Boot 3', 'Hibernate ORM', 'Groovy', 'REST / SOA'],
  },
  {
    layer: 'DATA LAYER', icon: '🗄️', color: '#7c3aed',
    desc: 'Polyglot persistence: PostgreSQL for transactional data, MongoDB for document store, Redis for caching, and Elasticsearch for full-text search.',
    techs: ['PostgreSQL (RDBMS)', 'MongoDB (NoSQL)', 'Redis Cache', 'Elasticsearch'],
  },
  {
    layer: 'API GATEWAY', icon: '🌐', color: '#f59e0b',
    desc: 'APIGEE and IBM API Connect manage API lifecycle — rate limiting, OAuth2 token validation, analytics, and developer portal. All external traffic passes through the gateway.',
    techs: ['APIGEE', 'IBM API Connect', 'OAuth 2.0 / JWT', 'Rate Limiting', 'mTLS'],
  },
  {
    layer: 'DEVOPS / CLOUD', icon: '🚀', color: '#ec4899',
    desc: 'GitOps workflow using Jenkins + ArgoCD for continuous deployment to Kubernetes (OpenShift). IaC with Terraform and Ansible for configuration management.',
    techs: ['Kubernetes / OpenShift', 'Jenkins CI/CD', 'ArgoCD (GitOps)', 'Terraform', 'Ansible', 'Docker'],
  },
  {
    layer: 'SECURITY (DoD)', icon: '🔒', color: '#ef4444',
    desc: 'Zero-trust architecture with HashiCorp Vault for secrets, RBAC policies, network segmentation, WAF, and full audit logging. FedRAMP Moderate compliant.',
    techs: ['HashiCorp Vault', 'Zero-Trust', 'RBAC / IAM', 'DoD STIG', 'FedRAMP'],
  },
];

export const patterns = [
  { title: 'API Gateway Pattern', icon: '🔀', desc: 'Single entry point for all clients. Handles auth, rate limiting, routing, and response aggregation.' },
  { title: 'Circuit Breaker', icon: '⚡', desc: 'Resilience4j circuit breakers prevent cascade failures with automatic fallback responses.' },
  { title: 'Sidecar / Service Mesh', icon: '📦', desc: 'Istio service mesh handles mTLS, observability, and traffic shaping. Each pod has Envoy sidecar proxy.' },
  { title: 'CQRS + Event Sourcing', icon: '🗃️', desc: 'Command/Query Responsibility Segregation with Kafka event bus for async inter-service communication.' },
  { title: 'Saga Pattern', icon: '🔄', desc: 'Choreography-based sagas manage distributed transactions without tight coupling or 2PC locks.' },
  { title: 'Strangler Fig', icon: '🏗️', desc: 'Legacy monolith incrementally replaced. API gateway routes traffic between old and new systems during migration.' },
];
