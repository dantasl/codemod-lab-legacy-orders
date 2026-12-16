# Legacy Orders

Local proof of concept with Node.js 22, TypeScript and Express 5. Use a POSIX shell. Run commands from this directory.

## Build and test

```sh
npm ci --ignore-scripts
npm run build
npm run test:pilot
npm run test:api
SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test
```

For an entirely cached installation, set `npm_config_offline=true`. Tests need local HTTP permission and use temporary stores. The five original black-box checks default to the compiled programs via npm. The test key is disposable.

## Try the API and invoice CLI

In a fresh shell, prepare a private store and a temporary key.

```sh
scratch=$(mktemp -d)
export ORDERS_DB="$scratch/orders.json" INVOICES_DB="$scratch/invoices.json"
export API_KEY=$(node -p 'crypto.randomUUID()') PORT=3000 TAX_RATE=0.08
npm start
```

From another terminal run these local requests.

```sh
curl -fsS http://127.0.0.1:3000/health
curl -fsS -H 'Content-Type: application/json' -d '{"customer":"Example","lines":[{"qty":1,"price":1000}]}' http://127.0.0.1:3000/orders
curl -fsS http://127.0.0.1:3000/orders/ORD-1001
```

Stop the server with Ctrl+C. In its original shell run the job twice. Expect one new invoice totaling 1080, then zero new invoices.

```sh
npm run invoice --silent
cat "$INVOICES_DB"
npm run invoice --silent
```

GET /orders lists orders. POST /orders/:id/hold and POST /orders/:id/release require the configured key in x-api-key. Only the server needs API_KEY. PORT defaults to 3000. The job uses TAX_RATE as a fraction, default 0.08. Paths default to data/orders.json and data/invoices.json in the application directory. Both programs write files. Run one writer at a time and restore both files together after a partial save.

Malformed JSON and null bodies receive 400. Empty requests and missing or falsy lines retain the empty-order default. Nonstandard customer or line shapes generate a warning without changing the accepted input. Such lines can still produce null amounts or stop invoicing. See the [invoice examples](pilot/README.md). The lab documents in docs describe the original exercise.

## Continuous integration

[Orders contract](.github/workflows/orders.yml) declares the same locked installation, build and three required test commands on Node.js 22. It selects both compiled entry points and uses a generated key for each test run. No deployment is configured. Local execution of these commands does not exercise GitHub-hosted runners.
