# 🛡️ Enterprise DevSecOps CI/CD Boilerplate

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)
![Security Scans](https://img.shields.io/badge/security--scans-enabled-blueviolet.svg)
![Docker](https://img.shields.io/badge/docker-ready-2496ED.svg?logo=docker)

A robust, production-ready full-stack boilerplate designed with **Security First (DevSecOps)** principles. It features a modern **Next.js** frontend, a hardened **Express.js** API, and an automated GitHub Actions CI/CD pipeline with baked-in security checks (SAST, Dependency Audits, Docker builds).

Perfect for teams looking to jumpstart a highly secure, scalable application architecture.

---

## 🏗 Architecture Overview

```mermaid
graph TD
    Client[Next.js Client] -->|HTTPS / REST| API[Express.js API]
    API --> DB[(Database)]
    
    subgraph DevSecOps Pipeline [GitHub Actions]
      Code[Source Code] -->|Push| SAST[Static Analysis & Audit]
      SAST -->|Pass| Docker[Build Docker Images]
      Docker -->|Push| Registry[Container Registry]
    end
```

## ✨ Key Features

### 🔒 Built-in Security (Backend)
- **Helmet**: Secures HTTP headers.
- **Express Rate Limiting**: Prevents brute-force and DDoS attacks out of the box.
- **CORS Mitigation**: Configured for strict origin limits.
- **Payload Limits**: Defends against large payload attacks.
- **Non-Root Docker Containers**: Adheres to the principle of least privilege.

### 🚀 Modern Frontend
- **Next.js 14** (App Router).
- **Tailwind CSS** for rapid styling.
- Highly optimized Multi-stage Docker build.

### ⚙️ CI/CD & Automation
- Automated `npm audit` (High/Critical blocks pipeline).
- Automated SonarCloud Code Quality scans.
- Automated Multi-stage Docker builds.
- Production-ready `docker-compose.yml`.

---

## 🛠 Getting Started

### Prerequisites
- [Docker](https://docs.docker.com/get-docker/) and Docker Compose installed.
- Node.js >= 20

### 🏃‍♂️ Running Locally with Docker

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/devsecops-ci-cd-boilerplate.git
   cd devsecops-ci-cd-boilerplate
   ```

2. Start the services:
   ```bash
   docker-compose up --build
   ```

3. Access the application:
   - **Frontend**: `http://localhost:3000`
   - **Backend API**: `http://localhost:5000/api/v1`
   - **Healthcheck**: `http://localhost:5000/healthz`

---

## 📖 Directory Structure

```
.
├── .github/workflows/   # CI/CD Pipelines (Security Scans, Docker Builds)
├── api/                 # Secure Express.js Backend
│   ├── src/
│   ├── Dockerfile       # Non-root multi-stage build
│   └── package.json
├── client/              # Next.js Frontend
│   ├── src/
│   ├── Dockerfile
│   └── package.json
├── k8s/                 # Kubernetes Manifests (Coming soon)
└── docker-compose.yml   # Local Orchestration
```

---

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting Pull Requests to us.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
