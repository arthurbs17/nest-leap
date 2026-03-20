FROM node:24.11.1-alpine AS base

RUN apk update && \
    apk add --no-cache openssl dumb-init

FROM base AS deps

WORKDIR /app

COPY package.json package-lock.json ./

RUN --mount=type=cache,id=npm,target=/root/.npm npm ci

COPY prisma ./prisma

RUN npm run db:generate

FROM base AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules

COPY . .

RUN npm run build

FROM base AS prod-deps

WORKDIR /app

COPY package.json package-lock.json ./

RUN --mount=type=cache,id=npm,target=/root/.npm npm ci --omit=dev

FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV SERVER_PORT=4001
ENV NODE_OPTIONS="--enable-source-maps"

RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001 || true

RUN mkdir -p /app/logs && chown -R nodejs:nodejs /app/logs

USER nodejs

COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

EXPOSE 4001

ENTRYPOINT ["/usr/bin/dumb-init", "--"]

CMD ["node", "dist/src/main.js"]
