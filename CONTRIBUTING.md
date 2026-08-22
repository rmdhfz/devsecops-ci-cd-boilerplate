# Contributing Guidelines

First off, thank you for considering contributing to the **DevSecOps CI/CD Boilerplate**! 

## 🛡️ Security First

As a DevSecOps project, security is our top priority. When submitting a Pull Request, please ensure:
1. No hardcoded secrets or credentials.
2. Dependencies added are free of known high/critical vulnerabilities.
3. Code does not bypass security middlewares (Helmet, Rate Limiter).
4. Dockerfiles remain running as non-root users.

## ⚙️ Development Process

1. Fork the repo and create your branch from `master`.
2. Ensure you have Docker and Node.js installed.
3. If you've added code that should be tested, add tests.
4. If you've changed APIs, update the documentation.
5. Ensure the test suite passes (run `docker-compose build` locally to verify Docker stages).
6. Issue a Pull Request.

## 📋 Pull Request Review Process

- All Pull Requests must pass the GitHub Actions security pipeline (`npm audit` and `SonarCloud`).
- A core maintainer will review your code for architectural and security standards.
- Once approved, it will be merged into `master`.

## 🐛 Reporting Bugs

Bugs are tracked as GitHub issues. Explain the problem and include additional details to help maintainers reproduce the problem.

*Thank you for making open source secure!*
