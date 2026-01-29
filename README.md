
# POC-19 (New): CI/CD Complete Project

This repository implements the CI/CD workflow shown in the diagram:

- **Continuous Integration (CI)**: build, unit test, static analysis, and **Review App** deployment per Pull Request (PR) into a temporary Kubernetes namespace.
- **Continuous Deployment (CD)**: on merge to `main`, build & push container and deploy to the **production** namespace.

> This is a **ready-to-fork template**. Replace placeholders like `ORG`, `REPO`, and set GitHub secrets described below.

---

## Tech Stack
- **App**: Node.js + Express
- **Tests**: Jest
- **Container**: Docker
- **Orchestration**: Kubernetes (Kustomize overlays for `review` and `prod`)
- **Registry**: GitHub Container Registry (GHCR)
- **CI/CD**: GitHub Actions

---

## Repository Structure
```
.
├── app/
│   ├── src/index.js
│   ├── package.json
│   ├── jest.config.js
│   └── tests/app.test.js
├── Dockerfile
├── docker-compose.yml
├── k8s/
│   ├── base/
│   │   ├── deployment.yaml
│   │   ├── service.yaml
│   │   └── kustomization.yaml
│   └── overlays/
│       ├── review/kustomization.yaml
│       └── prod/kustomization.yaml
├── .github/workflows/
│   ├── ci.yml
│   └── cd.yml
├── sonar-project.properties
├── .dockerignore
└── .gitignore
```

---

## How the Pipeline Works

### 1) CI on Pull Requests → **Review App**
1. Build & test Node app
2. Optional: run SonarQube static analysis (if token provided)
3. Build & push image to GHCR with tag `pr-<number>-<shortsha>`
4. Create/update a Kubernetes namespace `pr-<number>` and deploy there using Kustomize.

### 2) CD on Merge to `main` → **Production**
1. Build & test
2. Build & push image with tags `latest` and `<shortsha>`
3. Deploy to the `prod` namespace

---

## Prerequisites
- Docker installed locally (for development)
- A Kubernetes cluster reachable by the CI runner
- A service account kubeconfig saved as a GitHub secret `KUBE_CONFIG` (base64 contents or raw YAML)
- GitHub Container Registry enabled for your org

---

## Required GitHub Secrets
Create these in **Settings → Secrets and variables → Actions** (at repo or org level):

- `GHCR_USERNAME` — your GitHub username or org bot user
- `GHCR_TOKEN` — a **Classic PAT** with `write:packages`, `read:packages` and `repo` (or use `GITHUB_TOKEN` with proper permissions)
- `KUBE_CONFIG` — contents of kubeconfig that has access to your cluster (namespace-level permissions are enough)
- *(Optional)* `SONAR_TOKEN` — for SonarQube; also set `SONAR_HOST_URL` in workflow `env`

> If using `GITHUB_TOKEN` for GHCR, ensure workflow permissions include `packages: write`.

---

## Local Development
```bash
# 1) Install deps
cd app
npm install

# 2) Run with Node
npm start

# 3) Run tests
npm test

# 4) Build/push docker image (optional)
# docker build -t ghcr.io/ORG/REPO:local .
```

---

## Kubernetes Notes
- **Base** manifests define a Deployment and Service.
- **Overlays** set environment-specific labels and can override the image tag.
- CI uses Kustomize to set the dynamic image tag at deploy time.

---

## Cleanup Review Apps
When a PR is closed, the CI job will delete the corresponding namespace `pr-<number>`.

---

## Troubleshooting
- Ensure your cluster supports the created namespaces and your kubeconfig has the right RBAC.
- If GHCR login fails, verify PAT scopes and that the package visibility allows your org.
- For Sonar, ensure server is reachable from the runner and the project key matches `sonar-project.properties`.

---

## License
MIT
