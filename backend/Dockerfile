## BUILD STAGE
FROM node:20-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci

## RUN STAGE 
FROM node:20-alpine
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules 
COPY . .
ENV NODE_ENV=production
EXPOSE 5000
CMD ["node", "src/server.js"]