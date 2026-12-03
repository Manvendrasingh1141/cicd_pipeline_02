# Stage 1: Build the React application
FROM node:26-bookworm-slim AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG VITE_API_URL=/
ENV VITE_API_URL=${VITE_API_URL}
RUN npm run build

# Stage 2: Serve the production build with Nginx
FROM nginx:stable-alpine AS production

ENV NGINX_ENVSUBST_FILTER=^(BACKEND_URL|PORT)$
ENV PORT=80

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
