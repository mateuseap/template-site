# The tests run in the build: an image that fails them never exists.
FROM node:26-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm test

FROM nginxinc/nginx-unprivileged:1.31-alpine-slim
# What Alpine fixed since the base was built.
USER root
RUN apk upgrade --no-cache
USER 101
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/headers.conf /etc/nginx/headers.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
