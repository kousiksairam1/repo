
# Simple Node app container
FROM node:20-alpine AS base
WORKDIR /usr/src/app
COPY app/package*.json ./
RUN npm ci --omit=dev
COPY app/. .
EXPOSE 3000
CMD ["node", "src/index.js"]
