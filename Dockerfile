# Stage 1: Build stage
FROM node:20-alpine AS build

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci

# Copy full application code and build
COPY . .
# Webhook do n8n que recebe cliques e leads (definir no Easypanel como build arg)
ARG VITE_LEAD_ENDPOINT=""
ENV VITE_LEAD_ENDPOINT=$VITE_LEAD_ENDPOINT
RUN npm run build

# Stage 2: Production web server stage
FROM nginx:alpine

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy static built assets from build stage
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
