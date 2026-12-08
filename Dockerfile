# Stage 1: build the Angular app
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build


# Stage 2: serve the static bundle
FROM nginx:alpine
COPY --from=build /app/dist/noredlace-server-monitor/browser /usr/share/nginx/html
