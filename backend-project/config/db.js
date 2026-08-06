// Use mock database when MySQL is not available
const promisePool = require('./mockDb');

module.exports = promisePool;
