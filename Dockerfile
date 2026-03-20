FROM node:20-slim

WORKDIR /app

# Copy package files first
COPY package*.json ./

RUN npm install

# Copy the rest of the frontend source
COPY . .

# Expose Vite's default dev port
EXPOSE 5173

# Bind to 0.0.0.0 to allow access from outside the container
CMD ["npm", "run", "dev", "--", "--host"]
