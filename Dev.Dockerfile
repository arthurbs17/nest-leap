FROM node:24.11.1-alpine AS base

RUN apk update && \
    apk add --no-cache openssl dumb-init

FROM base AS installer

WORKDIR /app

COPY package.json package-lock.json ./

RUN --mount=type=cache,id=npm,target=/root/.npm npm ci

COPY prisma ./prisma

RUN npm run db:generate

FROM base AS runner

WORKDIR /app

COPY . .

COPY --from=installer /app/node_modules ./node_modules

ENV SERVER_PORT=3001
ENV NODE_ENV=development

EXPOSE 3001

CMD ["npm", "run", "start:dev"]
