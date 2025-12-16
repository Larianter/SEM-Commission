# --- Stage 1: Build Stage ---
FROM node:20-alpine AS builder

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json (if available)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the entire source code
COPY . .

# Build the TypeScript code (using your 'build' script)
RUN npm run build


# --- Stage 2: Production/Runtime Stage (Uses a minimal image) ---
FROM node:20-alpine AS final

# Set the working directory
WORKDIR /app

# Copy production dependencies from the builder stage
COPY --from=builder /app/package*.json ./
# Only install production dependencies
RUN npm install --omit=dev

# Copy the compiled application code (the 'dist' directory) from the builder stage
COPY --from=builder /app/dist ./dist

RUN mkdir -p /app/data

# Copy crucial files needed at runtime (like your certificate files)
# Adjust these paths based on where your server.ts expects them
COPY src/cert ./dist/cert

COPY src/docs/swagger.yaml ./dist/docs/swagger.yaml

# Expose the HTTPS port
EXPOSE 8443

# Set the environment variable for Node (important for performance/security)
ENV NODE_ENV production

# Define the command to run the application (this runs your compiled server.js)
CMD ["node", "dist/server.js"]