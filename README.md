# Project 2 – Docker-Based CI/CD Pipeline
A MERN Stack application demonstrating Docker-based Continuous Integration and Continuous Deployment (CI/CD) using Docker, Docker Compose, Docker Hub, GitHub Actions, and Render.

## 1. Project Overview
This project demonstrates how to containerize a MERN Stack application and implement an automated Docker-based CI/CD pipeline.

We use a **Monorepo Architecture**, where both frontend and backend applications are maintained inside a single GitHub repository.

Unlike Project 1, where the frontend and backend were deployed directly from their source code, this project uses Docker containers to package applications along with their runtime dependencies.

The primary objective is to automate the entire process:

- Develop and maintain application code.
- Run automated tests using GitHub Actions.
- Build Docker images for frontend and backend.
- Publish Docker images to Docker Hub.
- Deploy published images to Render.
- Automate deployment using Render Deploy Hooks.
- Maintain versioned Docker images for rollback.
The project helps understand how modern software engineering teams use containerization and CI/CD automation to deliver applications consistently across different environments.

## 2. Project Architecture
This project uses a Monorepo architecture with two independent applications.

**GitHub Repository:**

[https://github.com/Manvendrasingh1141/cicd_pipeline_02](https://github.com/Manvendrasingh1141/cicd_pipeline_02)

### Architecture Diagram

```
                   Developer
                       |
                       |
                  Git Push
                       |
                       v
                GitHub Repository
                  (Monorepo)
                       |
                       v
                GitHub Actions
                       |
             +---------+---------+
             |                   |
             v                   v
       Backend Tests       Frontend Tests
             |                   |
             +---------+---------+
                       |
                       v
               Docker Build & Push
                       |
             +---------+---------+
             |                   |
             v                   v
        Backend Image      Frontend Image
             |                   |
             +---------+---------+
                       |
                       v
                  Docker Hub
                       |
                       v
                 Render Deploy
                       |
             +---------+---------+
             |                   |
             v                   v
       Backend Container   Frontend Container
       Node + Express       Nginx + React
             |                   |
             +---------+---------+
                       |
                       v
                  MongoDB Atlas
```

### Architecture Components

Component | Technology | Responsibility

Source Code | GitHub | Stores frontend and backend code

CI Automation | GitHub Actions | Runs tests and builds images

Containerization | Docker | Packages applications

Multi-container Management | Docker Compose | Runs frontend and backend together

Image Registry | Docker Hub | Stores and distributes Docker images

Backend Deployment | Render | Runs the backend Docker container

Frontend Deployment | Render | Runs the frontend Docker container

Database | MongoDB Atlas | Stores application data

Web Server | Nginx | Serves React files and proxies API requests

## 3. Repository Folder Structure
The project uses a single GitHub repository containing separate frontend and backend folders.

```
cicd_pipeline_02/
│
├── client/
│   ├── src/
│   │   ├── test/setup.js
│   │   ├── App.jsx
│   │   ├── App.test.jsx
│   │   └── main.jsx
│   ├── .dockerignore
│   ├── .gitignore
│   ├── .oxlintrc.json
│   ├── Dockerfile
│   ├── index.html
│   ├── nginx.conf.template
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md
│   ├── vercel.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── models/task.js
│   │   ├── routes/taskRoutes.js
│   │   └── app.js
│   ├── tests/tasks.test.js
│   ├── server.js
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .gitignore
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── .github/
│   └── workflows/
│       └── docker-ci-cd.yml
│
├── docker-compose.yml
├── .gitignore
└── README.md
```
**Explanation of important directories and files:**

- `client/`: Contains the complete React frontend application.
- `server/`: Contains the Node.js backend, Express APIs, MongoDB configuration and automated tests.
- `client/Dockerfile`: Defines how the React application is built and packaged into a Docker image.
- `server/Dockerfile`: Defines how the Node.js backend is packaged into a Docker image.
- `client/.dockerignore`: Excludes unnecessary frontend files from the Docker build context.
- `server/.dockerignore`: Excludes unnecessary backend files from the Docker build context.
- `client/nginx.conf.template`: Configures Nginx to serve React production files and forward API requests to the backend.
- `docker-compose.yml`: Defines and manages frontend and backend Docker services.
- `.github/workflows/docker-ci-cd.yml`: Automates testing, image building, publishing and deployment.
Each application maintains its own `package.json` and `package-lock.json` because frontend and backend dependencies are managed independently.

## 4. Technology Stack

### Frontend

- React.js
- Vite
- JavaScript
- Vitest
- React Testing Library
- Nginx

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- REST APIs
- CORS
- Helmet
- Vitest
- Supertest

### Containerization

- Docker
- Dockerfile
- Docker Compose
- Docker Buildx
- Docker Hub

### CI/CD and Deployment

- GitHub
- GitHub Actions
- YAML
- Render
- Docker Hub Personal Access Token

## 5. Docker Environment Setup
We started by installing Docker Desktop on the local development machine.

Docker Desktop provides:

- Docker Engine
- Docker CLI
- Docker Compose
- Docker Buildx

### Verify Docker Installation
We used the following commands:

```
docker --version

docker compose version

docker info

docker run --rm hello-world
```
The `hello-world` container confirmed that Docker Engine was working correctly.

### Important Docker Commands

Command | Purpose

`docker images` | Lists available Docker images

`docker ps` | Shows running containers

`docker ps -a` | Shows all containers

`docker pull nginx` | Downloads an image

`docker run` | Creates and starts a container

`docker stop` | Stops a container

`docker rm` | Removes a container

`docker rmi` | Removes an image

`docker build` | Builds an image

`docker compose up` | Starts Compose services

`docker compose down` | Stops and removes Compose containers

`docker logs` | Displays container logs

`docker exec` | Executes commands inside a running container

## 6. Backend Dockerization
The backend was containerized using an official Node.js base image.

**File:** `server/Dockerfile`

The backend Dockerfile uses:

```
FROM node:26-bookworm-slim

ENV NODE_ENV=production

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev \
    && npm cache clean --force

COPY --chown=node:node server.js ./server.js

COPY --chown=node:node src ./src

USER node

EXPOSE 5000

CMD ["npm", "start"]
```

### Explanation of Docker Instructions

Instruction | Purpose

`FROM` | Selects the Node.js base image

`ENV` | Sets environment variables

`WORKDIR` | Sets the working directory inside the container

`COPY` | Copies application files

`RUN` | Executes commands during image creation

`EXPOSE` | Documents the application port

`CMD` | Defines the container startup command
The backend image installs only production dependencies using:

```
npm ci --omit=dev
```
This prevents unnecessary development dependencies from being included in the production container.

### Backend Docker Ignore
We created:

`server/.dockerignore`

Example:

```
node_modules
npm-debug.log*

.env
.env.*

.git
.github

coverage
tests
```
This excludes unnecessary files from the Docker build context and prevents local environment files from being included in the production image.

### Backend Server Configuration
The backend listens on the container's network interface:

```
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
```
Listening on `0.0.0.0` allows the application to receive traffic through the container network.

The backend starts using:

```
npm start
```

## 7. Frontend Dockerization Using Multi-Stage Builds
The frontend uses a **Multi-Stage Docker Build**.

Instead of running React through the Node.js development server in production, we build the React application using Node.js and serve the generated static files using Nginx.

**File:** `client/Dockerfile`

The architecture contains two stages.

### Stage 1: Build Stage

```
FROM node:26-bookworm-slim AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

ARG VITE_API_URL=/
ENV VITE_API_URL=${VITE_API_URL}

RUN npm run build
```
This stage:

1. Uses Node.js as the build environment.
2. Installs frontend dependencies.
3. Copies the React source code.
4. Executes `npm run build`.
5. Generates the production `dist/` directory.

### Stage 2: Production Stage

```
FROM nginx:stable-alpine AS production

ENV NGINX_ENVSUBST_FILTER=^(BACKEND_URL|PORT)$
ENV PORT=80

COPY --from=build /app/dist /usr/share/nginx/html

COPY nginx.conf.template /etc/nginx/templates/default.conf.template

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```
This stage:

1. Uses the lightweight Nginx Alpine image.
2. Copies the React production files from the build stage.
3. Copies the Nginx configuration template.
4. Serves the React application using Nginx.
Only the production build files are included in the final image. Node.js development dependencies and build tools are not included.

### Why Multi-Stage Builds?
Multi-stage builds help:

- Reduce the final Docker image size.
- Separate development and production environments.
- Avoid shipping unnecessary build dependencies.
- Improve the security and maintainability of production containers.

## 8. Nginx Configuration and Reverse Proxy
We created:

`client/nginx.conf.template`

Nginx performs two responsibilities:

1. Serves React production files.
2. Forwards API requests to the Express backend.
The important configuration is:

```
server {
    listen ${PORT};

    server_name _;

    root /usr/share/nginx/html;

    index index.html;

    location /api/ {
        proxy_pass ${BACKEND_URL};

        proxy_http_version 1.1;

        proxy_set_header Host $host;

        proxy_set_header X-Real-IP $remote_addr;

        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Why Use Nginx as a Reverse Proxy?
Instead of making frontend API requests directly to the backend domain, the browser communicates with the frontend origin.

For example:

```
Browser
   |
   v
Frontend Nginx
   |
   | /api/tasks
   v
Backend Express API
   |
   v
MongoDB Atlas
```
This makes API routing easier and allows the backend URL to be changed through an environment variable when the frontend container starts.

The browser can send requests to:

```
/api/tasks
```
Nginx forwards them to the backend.

### Vite Development Proxy
For local React development, we also configured the Vite proxy.

```
server: {
    proxy: {
        "/api": {
            target: "http://localhost:5000",
            changeOrigin: true
        }
    }
}
```
This provides the same-origin API request behaviour during local development.

### Frontend API URL
We use:

```
const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");
```
In local development, the default API base URL is `http://localhost:5000`.
The Vite development server also proxies `/api` requests to that backend when
`VITE_API_URL=/` is set. The production Docker build defaults `VITE_API_URL`
to `/`, so browser requests use the frontend origin.

Nginx then forwards `/api/` requests to the backend.

## 9. Docker Compose – Multi-Container Management
After building the frontend and backend Docker images independently, we used Docker Compose to manage them together.

**File:** `docker-compose.yml`

Docker Compose allows us to define:

- Multiple services.
- Container configurations.
- Port mappings.
- Environment variables.
- Internal networking.
- Health checks.
- Container dependencies.

### Docker Compose Architecture

```
              Browser
                 |
                 v
          localhost:8080
                 |
                 v
         Frontend Container
            Nginx : 80
                 |
                 v
          Internal Network
                 |
                 v
         Backend Container
          Express : 5000
                 |
                 v
            MongoDB Atlas
```

### Docker Compose Configuration

```
services:

  backend:
    build:
      context: ./server
      dockerfile: Dockerfile

    image: taskflow-server

    container_name: taskflow-backend

    env_file:
      - ./server/.env

    environment:
      NODE_ENV: production
      PORT: "5000"
      CLIENT_URL: "http://localhost:8080,http://localhost:5173"

    expose:
      - "5000"

    healthcheck:
      test:
        - CMD
        - node
        - -e
        - "fetch('http://127.0.0.1:5000/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

      interval: 10s
      timeout: 5s
      retries: 5
      start_period: 30s

    restart: unless-stopped

  frontend:
    build:
      context: ./client
      dockerfile: Dockerfile

    image: taskflow-client

    container_name: taskflow-frontend

    environment:
      BACKEND_URL: http://backend:5000
      PORT: "80"

    ports:
      - "8080:80"

    depends_on:
      backend:
        condition: service_healthy

    restart: unless-stopped
```

### Important Docker Compose Concepts
**1. Services**

We defined two independent services:

- `backend`
- `frontend`
**2. Build Context**

```
context: ./server
```
Tells Docker where to find the backend Dockerfile and build context.

Similarly:

```
context: ./client
```
Defines the frontend build context.

**3. Internal Networking**

The frontend accesses the backend through:

```
http://backend:5000
```
Here, `backend` is the Compose service name.

We do not use `localhost:5000` from the frontend container because localhost inside a container refers to that same container.

**4. Port Mapping**

```
ports:
  - "8080:80"
```
This maps:

- Host port: `8080`
- Container port: `80`
The application is accessible through:

[http://localhost:8080](http://localhost:8080)

**5. Health Checks**

The backend health check verifies whether the API is responding.

```
/api/health
```
The frontend uses:

```
depends_on:
  backend:
    condition: service_healthy
```
This ensures Docker Compose waits for the backend health check before starting the frontend.

### Important Docker Compose Commands

```
# Validate Compose configuration
docker compose config --quiet

# Build and start containers
docker compose up --build -d

# Check running services
docker compose ps

# View logs
docker compose logs -f

# View backend logs
docker compose logs -f backend

# View frontend logs
docker compose logs -f frontend

# Stop and remove containers
docker compose down
```

## 10. Docker Hub – Container Image Registry
Docker Hub is used to store and distribute the Docker images created by our CI/CD pipeline.

Instead of uploading source code to a deployment server, we publish ready-to-run Docker images.

### Docker Hub Repositories
We created two repositories:

**Backend Repository:**

[https://hub.docker.com/r/manvendrasingh1141/taskflow-backend](https://hub.docker.com/r/manvendrasingh1141/taskflow-backend)

**Frontend Repository:**

`manvendrasingh1141/taskflow-frontend`

### Image Naming Convention
Our Docker images follow this format:

```
DOCKERHUB_USERNAME/IMAGE_NAME:TAG
```
For example:

```
manvendrasingh1141/taskflow-backend:latest

manvendrasingh1141/taskflow-frontend:latest
```

### Image Versioning
We use two types of tags:

Tag | Purpose

`latest` | Latest published image

`sha-COMMIT_SHA` | Image associated with a specific Git commit
Example:

```
manvendrasingh1141/taskflow-backend:latest

manvendrasingh1141/taskflow-backend:sha-a5aeb14...
```
The SHA-based tag is important for identifying a specific image version and performing rollback.

### Docker Hub Personal Access Token
We generated a Docker Hub Personal Access Token rather than using the account password.

The token requires:

**Repository permission: Repo Read & Write**

This permission allows GitHub Actions to publish Docker images to Docker Hub.

We used Docker Hub repositories with Public visibility so that Render can pull images without additional registry credentials.

### Manual Docker Image Build and Push
Before automating the process, we learned how to build and publish images manually.

Prepare variables:

```
export DOCKERHUB_USERNAME="YOUR_DOCKERHUB_USERNAME"

export IMAGE_TAG="sha-$(git rev-parse --short HEAD)"
```
Authenticate:

```
docker login --username YOUR_DOCKERHUB_USERNAME
```
Build and publish backend:

```
docker buildx build \
  --platform linux/amd64 \
  -t "$DOCKERHUB_USERNAME/taskflow-backend:latest" \
  -t "$DOCKERHUB_USERNAME/taskflow-backend:$IMAGE_TAG" \
  --push \
  ./server
```
Build and publish frontend:

```
docker buildx build \
  --platform linux/amd64 \
  -t "$DOCKERHUB_USERNAME/taskflow-frontend:latest" \
  -t "$DOCKERHUB_USERNAME/taskflow-frontend:$IMAGE_TAG" \
  --push \
  ./client
```
We explicitly use:

```
--platform linux/amd64
```
This makes our image architecture compatible with the Render deployment target.

### Verify Published Images

```
docker buildx imagetools inspect \
  YOUR_USERNAME/taskflow-backend:latest
```

```
docker buildx imagetools inspect \
  YOUR_USERNAME/taskflow-frontend:latest
```
We verify that the images include:

```
linux/amd64
```

## 11. GitHub Actions – Automated Docker CI/CD
This is the central component of Project 2.

We created one GitHub Actions workflow:

```
.github/
└── workflows/
    └── docker-ci-cd.yml
```
The active CI/CD pipeline is defined in one workflow file.

The workflow contains three jobs.

### Job 1: Backend Testing
The backend CI job:

1. Checks out the source code.
2. Sets up Node.js.
3. Installs backend dependencies.
4. Runs automated backend tests.
Important commands:

```
npm ci

npm test
```
The working directory is:

```
server/
```

### Job 2: Frontend Testing
The frontend CI job:

1. Checks out the source code.
2. Sets up Node.js.
3. Installs frontend dependencies.
4. Runs frontend tests.
5. Validates the React production build.
Commands:

```
npm ci

npm test

npm run build
```
The working directory is:

```
client/
```

### Job 3: Docker Build and Push
The Docker job depends on both testing jobs.

```
needs:
  - backend-test
  - frontend-test
```
This ensures that Docker images are not published when either application fails its tests.

The job performs:

1. Checks out the repository.
2. Sets up Docker Buildx.
3. Authenticates with Docker Hub.
4. Builds the backend Docker image.
5. Publishes the backend Docker image.
6. Builds the frontend Docker image.
7. Publishes the frontend Docker image.

### GitHub Actions Trigger Configuration
The pipeline is configured for:

```
on:
  push:
    branches:
      - main

  pull_request:
    branches:
      - main
```
Behaviour:

Event | Automated operation

Push to `main` | Tests, image building and publishing

Pull Request | Tests and Docker build validation

Backend test failure | Stops image publishing

Frontend test failure | Stops image publishing

Docker image build failure | Stops publishing/deployment
For Pull Requests, Docker images are built with publishing disabled.

For pushes to `main`, Docker images are published to Docker Hub.

### Docker GitHub Actions Used

Action | Responsibility

`actions/checkout` | Checks out repository code

`actions/setup-node` | Sets up Node.js

`docker/setup-buildx-action` | Configures Docker Buildx

`docker/login-action` | Authenticates with Docker Hub

`docker/build-push-action` | Builds and publishes Docker images

## 12. GitHub Actions Secrets
To allow GitHub Actions to publish Docker images, we configured repository credentials.

Location:

`GitHub Repository → Settings → Secrets and variables → Actions`

### Docker Hub Credentials

Name | Type | Purpose

`DOCKERHUB_USERNAME` | Repository Secret | Identifies the Docker Hub account

`DOCKERHUB_TOKEN` | Repository Secret | Authenticates GitHub Actions for image publishing
The username is accessed through:

```
${{ secrets.DOCKERHUB_USERNAME }}
```
The token is accessed through:

```
${{ secrets.DOCKERHUB_TOKEN }}
```
Our Docker login configuration:

```
- name: Login to Docker Hub
  if: github.event_name == 'push'
  uses: docker/login-action@v4
  with:
    username: ${{ secrets.DOCKERHUB_USERNAME }}
    password: ${{ secrets.DOCKERHUB_TOKEN }}
```

### Why Are These Credentials Required?
**DOCKERHUB_USERNAME**

Identifies the Docker Hub account where the images will be published.

**DOCKERHUB_TOKEN**

Authenticates GitHub Actions with Docker Hub and allows it to push Docker images.

We use an access token instead of exposing the Docker Hub account password.

## 13. Render Deployment – Docker Image Hosting
After publishing the images to Docker Hub, we deploy them to Render.

Unlike Project 1, where Render built applications from GitHub source code, in Project 2 Render pulls already-built Docker images from Docker Hub.

We created two separate image-backed Render services.

### Backend Docker Service
Service name:

`taskflow-backend-docker`

Docker image:

```
docker.io/manvendrasingh1141/taskflow-backend:latest
```
Configuration:

Setting | Value

Source | Existing Image

Image | Docker Hub backend image

Credential | No credential for public images

Service type | Web Service

Port | 10000

Health Check | `/api/health`

### Frontend Docker Service
Service name:

`taskflow-frontend-docker`

Docker image:

```
docker.io/manvendrasingh1141/taskflow-frontend:latest
```
Configuration:

Setting | Value

Source | Existing Image

Image | Docker Hub frontend image

Credential | No credential for public images

Service type | Web Service

Port | 10000

Health Check | `/`
Both services run independently in Docker containers.

### Render Environment Variables
**Backend Environment Variables**

Variable | Type | Purpose

`NODE_ENV` | Config | Sets production environment

`PORT` | Config | Configures backend listening port

`MONGODB_URI` | Secret | MongoDB Atlas connection string

`CLIENT_URL` | Config | Allowed frontend origins for CORS
Example:

```
NODE_ENV=production
PORT=10000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=https://YOUR-FRONTEND-URL
```
**Frontend Environment Variables**

Variable | Type | Purpose

`PORT` | Config | Port used by Nginx

`BACKEND_URL` | Config | Backend URL used by Nginx reverse proxy
Example:

```
PORT=10000
BACKEND_URL=https://YOUR-BACKEND-URL
```
The frontend container receives the backend URL at runtime, allowing the same Docker image to work in different environments.

## 14. Automated Render Deployment Using Deploy Hooks
Pushing a new Docker image to Docker Hub does not by itself trigger a redeployment of an existing image-backed Render service.

To automate this process, we configured separate Render Deploy Hooks.

### Backend Render Deploy Hook
Created from:

`Render → taskflow-backend-docker → Settings → Deploy Hook`

### Frontend Render Deploy Hook
Created from:

`Render → taskflow-frontend-docker → Settings → Deploy Hook`

Both hooks are stored as GitHub repository secrets.

### GitHub Secrets for Render

Secret Name | Purpose

`RENDER_BACKEND_DEPLOY_HOOK_URL` | Triggers backend Docker deployment

`RENDER_FRONTEND_DEPLOY_HOOK_URL` | Triggers frontend Docker deployment

### Why Do We Need Two Hooks?
We have two independent Render services and two independent Docker images.

Therefore, each service requires its own deployment trigger.

### Deployment Using Image Tags
The GitHub Actions workflow sends the exact image tag associated with the current Git commit.

Backend:

```
curl --fail --silent --show-error --get \
  --data-urlencode \
  "imgURL=docker.io/${DOCKERHUB_USERNAME}/taskflow-backend:sha-${GITHUB_SHA}" \
  "$RENDER_BACKEND_DEPLOY_HOOK_URL"
```
Frontend:

```
curl --fail --silent --show-error --get \
  --data-urlencode \
  "imgURL=docker.io/${DOCKERHUB_USERNAME}/taskflow-frontend:sha-${GITHUB_SHA}" \
  "$RENDER_FRONTEND_DEPLOY_HOOK_URL"
```
This makes sure the Render services are instructed to deploy the Docker images associated with the exact GitHub commit.

## 15. Complete Automated Docker CI/CD Workflow
The final CI/CD process works as follows:

### Step 1: Developer Pushes Code
A developer updates application code and pushes changes to the GitHub `main` branch.

### Step 2: GitHub Actions Starts
The Docker CI/CD workflow is triggered automatically.

### Step 3: Backend and Frontend Testing
GitHub Actions runs both testing jobs independently.

Backend:

```
Install Dependencies
       |
       v
Run Backend Tests
```
Frontend:

```
Install Dependencies
       |
       v
Run Frontend Tests
       |
       v
Build React Application
```
Both jobs must succeed before the Docker job runs.

### Step 4: Docker Image Building
GitHub Actions builds two Docker images:

```
taskflow-backend

taskflow-frontend
```
Both images target:

```
linux/amd64
```

### Step 5: Publish Images to Docker Hub
Each image receives two tags:

```
latest

sha-GITHUB_COMMIT_SHA
```
The images are published using the Docker Buildx GitHub Action.

### Step 6: Trigger Render Deployment
After both image publishing steps succeed:

- Backend deploy hook is triggered.
- Frontend deploy hook is triggered.
Render pulls the exact SHA-tagged Docker images and begins deployment.

### Complete Workflow Diagram

```
              Developer
                  |
                  v
             GitHub Push
                  |
                  v
          GitHub Actions Starts
                  |
          +-------+-------+
          |               |
          v               v
    Backend Tests    Frontend Tests
          |               |
          +-------+-------+
                  |
                  v
         Both Tests Successful?
                  |
                  v
        Docker Build & Publish
                  |
          +-------+-------+
          |               |
          v               v
     Backend Image   Frontend Image
          |               |
          v               v
      Docker Hub      Docker Hub
          |               |
          +-------+-------+
                  |
                  v
           Render Deploy Hooks
                  |
          +-------+-------+
          |               |
          v               v
     Backend Deploy   Frontend Deploy
          |               |
          +-------+-------+
                  |
                  v
           Live MERN Application
```

## 16. Issues Encountered and Their Resolutions
During implementation, we encountered several issues. These helped us understand Docker authentication, container networking, image publishing, and deployment configuration.

### Issue 1: Docker Hub Username Required
**Error:**

```
Run docker/login-action@v4

Error: Username required
```
**Cause:**

The workflow originally referenced:

```
username: ${{ vars.DOCKERHUB_USERNAME }}
```
However, the Docker Hub username was stored under GitHub Repository Secrets rather than Repository Variables.

Therefore, GitHub Actions received an empty username.

**Resolution:**

We updated the reference to:

```
username: ${{ secrets.DOCKERHUB_USERNAME }}
```
We also checked that the username was configured under GitHub Actions Secrets.

### Issue 2: Docker Hub Access Token Insufficient Permissions
**Error:**

```
401 Unauthorized

access token has insufficient scopes
```
**Cause:**

Docker Hub rejected the image publishing operation because the Personal Access Token did not have sufficient repository permissions.

**Resolution:**

Generated a new Docker Hub Personal Access Token with:

```
Repo Read & Write
```
Updated the existing GitHub secret:

```
DOCKERHUB_TOKEN
```
The workflow could then authenticate with the appropriate permissions to publish Docker images.

### Issue 3: ARM64 and AMD64 Architecture Differences
**Problem:**

Local development machines may use ARM64 architecture, especially Apple Silicon Macs.

Render's Docker deployment requires an image compatible with `linux/amd64`.

**Resolution:**

We explicitly specified the target architecture during Docker builds:

```
--platform linux/amd64
```
We also verified the architecture using:

```
docker buildx imagetools inspect IMAGE_NAME
```
This helps prevent platform compatibility issues during cloud deployment.

### Issue 4: Frontend and Backend Docker Networking
**Problem:**

Inside a Docker container, `localhost` refers to the current container, not another container.

Therefore, the frontend container cannot use `localhost:5000` to reach the backend container.

**Resolution:**

We used Docker Compose service-name networking:

```
http://backend:5000
```
Nginx forwards frontend API requests to the backend through this internal Docker network.

### Issue 5: Frontend and Backend Deployment Ports
**Problem:**

The Nginx container initially listened on port `80`, while Render expects the web service to listen on its configured `PORT`, which we set to `10000`.

**Resolution:**

We updated the Nginx template:

```
listen ${PORT};
```
And configured environment-variable substitution for `BACKEND_URL` and `PORT`.

For local Compose, we kept:

```
PORT=80
```
For Render, we configured:

```
PORT=10000
```
This allowed us to use the same frontend image in local and cloud environments.

### Issue 6: Backend CORS Configuration
**Problem:**

The frontend and backend are hosted as separate services, so their origins are different.

**Cause:**

Express CORS must allow the actual frontend origin.

**Resolution:**

Updated the backend environment variable:

```
CLIENT_URL=https://YOUR-FRONTEND-RENDER-URL
```
The Express application reads the permitted origins from this environment variable.

Nginx forwards API requests to the backend while preserving the browser's frontend Origin header.

## 17. Rollback Strategy
A rollback allows us to restore a previously working application version when a newer deployment introduces problems.

We implemented commit-specific Docker image tags to make this possible.

Example:

```
Version A:

taskflow-backend:sha-aaaa111
taskflow-frontend:sha-aaaa111

Version B:

taskflow-backend:sha-bbbb222
taskflow-frontend:sha-bbbb222
```
If Version B creates a problem, we can redeploy Version A.

### Rollback Using Render Dashboard

1. Open the backend Render service.
2. Navigate to Deploys.
3. Identify the previous successful deployment.
4. Select Rollback.
5. Repeat the process for the frontend service.
6. Verify both applications work with the restored versions.

### Rollback Using Docker Image Tags
We can also use Render Deploy Hooks with a previous image tag.

Backend:

```
curl --fail --get \
  --data-urlencode \
  "imgURL=docker.io/YOUR_USERNAME/taskflow-backend:sha-OLD_SHA" \
  "$RENDER_BACKEND_DEPLOY_HOOK_URL"
```
Frontend:

```
curl --fail --get \
  --data-urlencode \
  "imgURL=docker.io/YOUR_USERNAME/taskflow-frontend:sha-OLD_SHA" \
  "$RENDER_FRONTEND_DEPLOY_HOOK_URL"
```
The previous SHA-tagged images must still be available in Docker Hub.

**Important:** Rollback restores application images and code. It does not automatically restore MongoDB data or reverse database schema migrations.

Rollback should only be marked as successfully tested after both services are restored and the application passes its health and CRUD checks.

## 18. Environment Variables and Secrets Summary
This section provides a complete reference for the environment variables and credentials used in the project.

### A. Backend Local Environment – `server/.env`

```
MONGODB_URI=your_mongodb_atlas_connection_string

NODE_ENV=production

PORT=5000
```
This file is used by Docker Compose for local development and is not committed to GitHub.

### B. Frontend Docker Runtime Environment

```
PORT=80

BACKEND_URL=http://backend:5000
```
These values are supplied through Docker Compose for local execution.

### C. Backend Render Environment

```
NODE_ENV=production

PORT=10000

MONGODB_URI=your_mongodb_atlas_connection_string

CLIENT_URL=https://YOUR-FRONTEND-RENDER-URL
```

### D. Frontend Render Environment

```
PORT=10000

BACKEND_URL=https://YOUR-BACKEND-RENDER-URL
```

### E. GitHub Repository Secrets
The following credentials are used by GitHub Actions:

```
DOCKERHUB_USERNAME

DOCKERHUB_TOKEN

RENDER_BACKEND_DEPLOY_HOOK_URL

RENDER_FRONTEND_DEPLOY_HOOK_URL
```

Secret | Purpose

`DOCKERHUB_USERNAME` | Identifies the Docker Hub account

`DOCKERHUB_TOKEN` | Authenticates Docker Hub image publishing

`RENDER_BACKEND_DEPLOY_HOOK_URL` | Triggers backend deployment

`RENDER_FRONTEND_DEPLOY_HOOK_URL` | Triggers frontend deployment
We use GitHub Secrets instead of storing these credentials directly in workflow YAML files.

### F. Docker Hub Personal Access Token
Required permission:

```
Repo Read & Write
```
This allows GitHub Actions to pull and publish images.

No Render registry credential is needed while the Docker Hub repositories remain public.

## 19. Security Practices
Several security practices were followed while implementing the pipeline.

1. **Environment variable separation:** Database credentials are stored in Render environment variables rather than application source code.
2. **Git ignore:** Actual `.env` files are excluded from Git tracking.
3. **Docker ignore:** Unnecessary files, local dependencies, and environment files are excluded from Docker build contexts.
4. **GitHub Secrets:** Docker Hub tokens and Render deploy hooks are stored as encrypted repository secrets.
5. **Personal Access Tokens:** Docker Hub authentication uses a restricted Read & Write access token rather than an account password.
6. **Public image safety:** Since Docker Hub repositories are public, no credentials or private configuration should be embedded in the Docker images.
7. **Non-root execution:** The backend Dockerfile can run the Node.js process using a non-root user to reduce container privileges.
8. **Image versioning:** SHA-specific tags provide a traceable relationship between Git commits and deployed images.

## 20. Project Deployment URLs

### GitHub Repository
[https://github.com/Manvendrasingh1141/cicd_pipeline_02](https://github.com/Manvendrasingh1141/cicd_pipeline_02)

### Docker Hub Repositories
**Backend:**

[https://hub.docker.com/r/manvendrasingh1141/taskflow-backend](https://hub.docker.com/r/manvendrasingh1141/taskflow-backend)

**Frontend:**

`manvendrasingh1141/taskflow-frontend`

### Render Services
**Backend Docker Service:**

`https://YOUR-BACKEND-RENDER-URL`

**Frontend Docker Service:**

`https://YOUR-FRONTEND-RENDER-URL`

Replace the placeholders with the actual service URLs after deployment verification.

## 21. Key Learnings
Through this project, we explored and implemented several important software engineering and DevOps concepts.

1. **Docker Fundamentals:** Understanding images, containers, Docker Engine, and Docker CLI.
2. **Dockerfile:** Writing instructions to package applications into Docker images.
3. **Multi-Stage Docker Builds:** Separating application build environments from production runtime environments.
4. **Docker Compose:** Managing multiple containers using a single YAML configuration file.
5. **Container Networking:** Understanding how containers communicate through Docker networks and service names.
6. **Nginx:** Serving React production files and forwarding API requests to backend services.
7. **Docker Hub:** Publishing, storing, tagging, and distributing Docker images.
8. **Docker Buildx:** Building images for specific target architectures.
9. **GitHub Actions:** Automating testing, Docker image building, publishing, and deployment.
10. **GitHub Secrets:** Securely managing Docker Hub credentials and Render deployment hooks.
11. **CI/CD Job Dependencies:** Ensuring Docker images are published only after backend and frontend tests pass.
12. **Environment Variables:** Managing application configuration independently across local and cloud environments.
13. **Render Deployment:** Running prebuilt Docker images in cloud-hosted services.
14. **Reverse Proxy:** Understanding how Nginx routes API traffic to backend services.
15. **Image Versioning:** Using Git commit SHA tags for traceability and rollback.
16. **Rollback Strategy:** Understanding how to restore a previous application version using versioned Docker images.

## 22. Future Improvements
The current implementation provides a foundation for production-style Docker CI/CD. It can be extended through:

- Docker image vulnerability scanning using Trivy.
- Automated dependency security scanning.
- Smaller and more optimized Docker images.
- Deployment approval gates.
- Automated smoke and end-to-end testing.
- Health monitoring and alerting.
- Automated rollback after failed health checks.
- Blue-Green deployment.
- Canary deployment.
- Kubernetes orchestration.
- Terraform-based infrastructure management.
- Migration from Render to AWS EC2 and other cloud infrastructure.

## 23. Conclusion
This project demonstrates how a MERN Stack application can be containerized and deployed through an automated Docker-based CI/CD pipeline.

We started by creating Docker images for the frontend and backend independently. We then introduced Docker Compose to manage multiple containers through a single configuration file.

Next, we used Docker Hub as our container registry to publish versioned Docker images. GitHub Actions automated backend testing, frontend testing, production build validation, Docker image creation, and image publishing.

Finally, Render was configured to deploy the prebuilt Docker images using separate deployment hooks for frontend and backend services.

The project also helped us understand important real-world engineering concepts such as multi-stage Docker builds, container networking, environment-variable management, Docker image versioning, CI/CD job dependencies, reverse proxy configuration, and rollback strategies.

**The main objective was not just to run an application inside Docker, but to understand how developers package, distribute, automate, deploy, and manage applications using containers in real-world software engineering environments.**