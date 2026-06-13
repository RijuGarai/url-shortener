# ==========================================
# Stage 1: Build the React application
# ==========================================
FROM node:20-alpine AS build

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json first to leverage Docker cache
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application source code
COPY . .

# Build the Vite app for production
RUN npm run build

# ==========================================
# Stage 2: Serve the app with Nginx
# ==========================================
FROM nginx:alpine

# Copy the build output from the previous stage to Nginx's default public folder
# Note: Vite outputs to the 'dist' folder by default (Create React App used 'build')
COPY --from=build /app/dist /usr/share/nginx/html

# Copy a custom nginx configuration if you have routing issues (optional but recommended for React Router)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80 to the outside world
EXPOSE 80

# Start Nginx when the container runs
CMD ["nginx", "-g", "daemon off;"]