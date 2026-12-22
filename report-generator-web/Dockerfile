FROM cgr.dev/chainguard/node:latest-dev
ENV NODE_ENV=development \
    NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY --chown=node:node . .

EXPOSE 3000
ENTRYPOINT ["/bin/sh", "-c"]
CMD ["npm run dev -- --hostname 0.0.0.0 --port 3000"]
