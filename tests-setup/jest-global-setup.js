// Waits for MySQL to be available before running tests
const mysql = require('mysql2/promise');

module.exports = async () => {
  const maxRetries = 10;
  const delay = 1000;
  for (let i = 0; i < maxRetries; i++) {
    try {
      const connection = await mysql.createConnection({
        uri: process.env.DATABASE_URL || 'mysql://user:password@localhost:3306/mydb'
      });
      await connection.ping();
      await connection.end();
      console.log('MySQL is up - proceeding with tests');
      return;
    } catch (err) {
      console.log('Waiting for MySQL...');
      await new Promise((res) => setTimeout(res, delay));
    }
  }
  throw new Error('MySQL not available after waiting');
};
