# Use official Node.js image
FROM node:26-bookworm-slim

# Production environment
ENV NODE_ENV=production

# Set working directory
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev \
    && npm cache clean --force

# Copy backend source code
COPY --chown=node:node server.js ./server.js
COPY --chown=node:node src ./src

# Run application as non-root user
USER node

# Expose backend port
EXPOSE 5000

# Start backend
CMD ["npm", "start"]