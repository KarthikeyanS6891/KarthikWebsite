const sql = require('mssql/msnodesqlv8');

const useWindowsAuth =
  String(process.env.DB_TRUSTED_CONNECTION ?? 'true').toLowerCase() === 'true';

const odbcDriver = process.env.DB_ODBC_DRIVER || 'ODBC Driver 17 for SQL Server';
const server = process.env.DB_SERVER;
const database = process.env.DB_NAME;
const encrypt = String(process.env.DB_ENCRYPT).toLowerCase() === 'true';
const trustCert =
  String(process.env.DB_TRUST_SERVER_CERTIFICATE).toLowerCase() === 'true';

const parts = [
  `Driver={${odbcDriver}}`,
  `Server=${server}`,
  `Database=${database}`,
  `Encrypt=${encrypt ? 'yes' : 'no'}`,
  `TrustServerCertificate=${trustCert ? 'yes' : 'no'}`,
];

if (useWindowsAuth) {
  parts.push('Trusted_Connection=Yes');
} else {
  parts.push(`Uid=${process.env.DB_USER}`);
  parts.push(`Pwd=${process.env.DB_PASSWORD}`);
}

const connectionString = parts.join(';') + ';';

const config = {
  connectionString,
  driver: 'msnodesqlv8',
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

let poolPromise;

function getPool() {
  if (!poolPromise) {
    poolPromise = sql.connect(config).catch((err) => {
      poolPromise = undefined;
      throw err;
    });
  }
  return poolPromise;
}

module.exports = { sql, getPool };
