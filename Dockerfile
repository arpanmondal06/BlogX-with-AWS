FROM node:18-alpine AS builder
WORKDIR /app

COPY package*.json ./
COPY package-lock.json ./
RUN npm ci --legacy-peer-deps

COPY . .

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}
RUN npm run build

# Nginx stage
FROM nginx:1.23-alpine AS runner
LABEL maintainer="Arpan Mondal"

RUN mkdir -p /usr/share/nginx/html && rm -rf /usr/share/nginx/html/*

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=builder /app/dist /usr/share/nginx/html

COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

EXPOSE 80

ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
