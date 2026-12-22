FROM cgr.dev/chainguard/node:latest-dev

ENV NODE_ENV=development \
    PORT=3000

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

EXPOSE 3000

ENTRYPOINT ["/bin/sh", "-c"]

CMD ["npm run start:dev"]