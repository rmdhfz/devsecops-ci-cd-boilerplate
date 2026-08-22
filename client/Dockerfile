FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Use a multi-stage build to reduce image size and attack surface
FROM node:20-alpine

# Set node environment to production
ENV NODE_ENV production

# Run as non-root user for security
USER node

WORKDIR /app

COPY --chown=node:node --from=builder /app/.next ./.next
COPY --chown=node:node --from=builder /app/public ./public
COPY --chown=node:node --from=builder /app/package*.json ./
COPY --chown=node:node --from=builder /app/next.config.ts ./

RUN npm ci --only=production

EXPOSE 3000

CMD ["npm", "start"]
