FROM --platform=linux/amd64 node:20
ENV NODE_ENV=production
WORKDIR /app
COPY package*.json ./
# ENV PATH /opt/node_modules/.bin:$PATH
RUN npm ci
COPY ./ .
EXPOSE 1337
RUN ["npm", "run", "build"]
CMD ["npm", "run", "start"]
