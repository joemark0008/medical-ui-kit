# syntax=docker/dockerfile:1
# Production image: static docs site + registry JSON behind nginx.
# Build from the repository root:  docker build -f apps/www/Dockerfile -t medkit-www .
FROM node:22-alpine AS build
WORKDIR /app
ENV NPM_CONFIG_UPDATE_NOTIFIER=false NPM_CONFIG_FUND=false
COPY package.json package-lock.json tsconfig.base.json ./
COPY apps/www/package.json apps/www/
RUN npm ci --workspace apps/www --include-workspace-root --ignore-scripts
COPY scripts scripts
COPY apps/www apps/www
RUN npm run build -w apps/www

FROM nginx:1.27-alpine
COPY apps/www/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/apps/www/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --retries=3 CMD wget -qO- http://127.0.0.1/health >/dev/null || exit 1
