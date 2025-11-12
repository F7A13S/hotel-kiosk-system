# -------- Build stage --------
FROM node:20-alpine AS build
WORKDIR /app

RUN corepack enable && corepack prepare pnpm@10.15.1 --activate

# Copy workspace manifests
COPY package.json pnpm-workspace.yaml ./
COPY apps/kiosk-frontend/package.json ./apps/kiosk-frontend/
COPY packages/ui-kit/package.json ./packages/ui-kit/
COPY packages/shared-types/package.json ./packages/shared-types/

RUN pnpm install --frozen-lockfile

# Copy sources
COPY apps/kiosk-frontend ./apps/kiosk-frontend
COPY packages/ui-kit ./packages/ui-kit
COPY packages/shared-types ./packages/shared-types

# Build Vite
WORKDIR /app/apps/kiosk-frontend
# default API base can be overridden at runtime by reverse proxy; Vite still builds static files
RUN pnpm exec vite build

# -------- Nginx runtime --------
FROM nginx:alpine AS runtime
WORKDIR /usr/share/nginx/html
# Copy built assets
COPY --from=build /app/apps/kiosk-frontend/dist ./
# Kiosk-friendly nginx config (disables caching, enables SPA history)
COPY infra/nginx/kiosk.conf /etc/nginx/conf.d/default.conf

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
