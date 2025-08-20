# Build frontend
FROM node:22-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ .
RUN npm run build

# Build backend
FROM node:22-alpine AS backend
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm install
COPY backend/ .
# Copy frontend build to backend public folder
COPY --from=frontend-build /app/frontend/build ./public

EXPOSE 3001
CMD ["node", "src/index.js"]