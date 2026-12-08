// Compatibility entrypoint; build the TypeScript implementation with npm run build.
var job = require('../dist/jobs/invoice');
if (require.main === module) console.log('invoiced ' + job.run() + ' orders');
module.exports = job;
