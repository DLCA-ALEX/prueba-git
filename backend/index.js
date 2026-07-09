const path = require('path');
const dotenv = require('dotenv');
const Server = require('./src/server');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const server = new Server();
server.start();
