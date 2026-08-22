FROM node:20-alpine AS builder

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

# Use a multi-stage build to reduce image size and attack surface
FROM node:20-alpine

# Set node environment to production
ENV NODE_ENV production

# Run as non-root user for security
USER node

WORKDIR /usr/src/app

COPY --chown=node:node --from=builder /usr/src/app .

EXPOSE 5000

CMD ["node", "src/index.js"]
