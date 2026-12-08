# ---------- Build stage: install all dependencies and compile TypeScript ----------
FROM node:24-slim AS build
WORKDIR /app

# Copy only the package manifests first so the npm ci layer is cached
# until a dependency changes (like copying .csproj files before dotnet restore).
COPY package.json package-lock.json ./
COPY packages/domain/package.json packages/domain/
COPY packages/application/package.json packages/application/
COPY packages/infrastructure/package.json packages/infrastructure/
COPY packages/presentation/package.json packages/presentation/
RUN npm ci

# Copy the source and compile all packages (tsc -b via project references).
COPY . .
RUN npm run build

# ---------- Runtime stage: production dependencies + compiled output only ----------
FROM node:24-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production

# Same manifest layout as the build stage so npm ci recreates the
# @task-manager/* workspace symlinks, this time without devDependencies.
COPY package.json package-lock.json ./
COPY packages/domain/package.json packages/domain/
COPY packages/application/package.json packages/application/
COPY packages/infrastructure/package.json packages/infrastructure/
COPY packages/presentation/package.json packages/presentation/
RUN npm ci --omit=dev && npm cache clean --force

# Each package's dist sits next to its package.json, where "main" points.
COPY --from=build /app/packages/domain/dist packages/domain/dist
COPY --from=build /app/packages/application/dist packages/application/dist
COPY --from=build /app/packages/infrastructure/dist packages/infrastructure/dist
COPY --from=build /app/packages/presentation/dist packages/presentation/dist

# Run as the unprivileged user that ships with the official Node image.
USER node

EXPOSE 3000
CMD ["node", "packages/presentation/dist/server.js"]
