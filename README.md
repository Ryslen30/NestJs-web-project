# Web Project API

A NestJS 10 modular monolith written in TypeScript. AppModule loads global configuration and DatabaseModule manages the shared MongoDB connection. The starter GET / returns Hello World!

## Local setup

Use Node.js 22 and npm 10 (tested with 22.19.0 and 10.9.3). From the project root, run `npm ci` to install the locked dependencies.

If .env is missing, copy .env.example to .env. In PowerShell use `if (!(Test-Path .env)) { Copy-Item .env.example .env }`.

```dotenv
PORT=3000
MONGODB_URI=
```

PORT defaults to 3000. Set MONGODB_URI locally before starting. A blank value stops startup. Keep .env private and leave .env.example empty of credentials.

## One Atlas database for three developers

1. Choose one existing Atlas cluster and agree on a database name. In Atlas Database Access, create three separate database users with unique passwords. Grant each readWrite only on the agreed database.
2. In Network Access, allow each developer's current public IP individually. Update the entries when addresses change.
3. Each developer should use Connect > Drivers > Node.js for the same cluster. Put the connection string in their own .env, inserting only their own credentials. Percent-encode special characters in the username and password. Include the agreed database name after the host slash and before the query string.
4. Never share connection strings in chat, logs, or source control. All three accounts access the same data.

## Run and verify

- `npm run start:dev` starts watch mode.
- `npm start` starts normally.
- `npm run build` followed by `npm run start:prod` runs the compiled app.

Wait for **MongoDB connected** and the Nest startup message. Open [the starter endpoint](http://localhost:3000/) and [Swagger UI](http://localhost:3000/api) to verify the API. The [OpenAPI document](http://localhost:3000/api-json) describes Web Project API version 1.0. Adjust the URLs if PORT changes. Press Ctrl+C to shut down and check for **MongoDB disconnected**.

If connection fails, check the cluster status, IP access list, database user and URI encoding locally. Startup waits for a database connection.

## Checks

Run `npm run build`, `npm run lint`, `npm test` and `npm run test:e2e`. Lint applies automatic fixes. The HTTP test replaces DatabaseModule so both test suites run without Atlas credentials.
