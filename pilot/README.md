# Invoice and storage pilot

Use Node.js 22 from the checkout root. Install the locked development packages and compile before running the job.

```sh
npm ci --offline --ignore-scripts
npm run build
npm run test:pilot
npm test
```

The offline install requires the cached packages. The pilot tests use disposable JSON files. The five original tests start a temporary local HTTP server and select the built invoice job by default. Leave SERVER_CMD and JOB_CMD unset for that combination.

## Run the invoice job in isolation

The command writes both stores. With no overrides it uses the application's data directory. This example uses copies and prints the location for inspection.

```sh
(
  set -e
  scratch=$(mktemp -d)
  echo "$scratch"
  cp data/orders.json data/invoices.json "$scratch/"
  export ORDERS_DB="$scratch/orders.json" INVOICES_DB="$scratch/invoices.json"
  export TAX_RATE=0.08
  npm run invoice --silent
  cat "$INVOICES_DB"
  npm run invoice --silent
)
```

TAX_RATE is a fraction and defaults to 0.08. A missing store starts empty. Existing JSON and application-specific fields are preserved on read. Each run writes orders first and invoices second. Keep writers serialized and restore both files from a matching snapshot after an interrupted save.

The original server and legacy JavaScript remain unchanged. The pilot check uses separate threshold inputs at 1,000.00 and 1,000.01 with a frozen invoice digest. At 8% tax the expected totals are 1,080.00 and 1,026.01.
