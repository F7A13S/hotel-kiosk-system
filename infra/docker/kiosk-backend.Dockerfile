# -------- Build stage --------
FROM node:20-alpine AS build
WORKDIR /app

# Use pnpm (or npm if you prefer)
RUN corepack enable && corepack prepare pnpm@10.15.1 --activate

# Copy workspace manifests for caching
COPY package.json pnpm-workspace.yaml ./
COPY apps/kiosk-backend/package.json ./apps/kiosk-backend/

# Install only what's needed for the backend workspace
RUN pnpm install --frozen-lockfile --filter kiosk-backend...

# Copy source
COPY apps/kiosk-backend ./apps/kiosk-backend

# Build TS
WORKDIR /app/apps/kiosk-backend
RUN pnpm exec tsc -p tsconfig.json

# -------- Runtime stage --------
FROM node:20-alpine AS runtime
WORKDIR /app

# ✳️ Patch Alpine packages in the final image to pull security fixes
RUN apk update && apk upgrade --no-cache \
    && addgroup -S nodegrp && adduser -S node -G nodegrp

ENV NODE_ENV=production

# Copy only what's required to run
COPY --from=build /app/apps/kiosk-backend/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/apps/kiosk-backend/dist ./dist

USER node
EXPOSE 3000
CMD ["node", "dist/main.js"]
