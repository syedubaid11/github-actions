# Stage 1: Install dependencies
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json .
RUN npm install --omit=dev

# Stage 2: Production image
FROM node:20-alpine
WORKDIR /app

# Copy only what we need (not the full node_modules from host)
COPY --from=deps /app/node_modules ./node_modules
COPY index.js .

# Don't run as root inside the container
USER node

EXPOSE 3000
CMD ["node", "index.js"]
