// Compatibility entrypoint; compile first with npm run build.
var server = require('./dist/server');
if (require.main === module) server.start();
module.exports = server;
