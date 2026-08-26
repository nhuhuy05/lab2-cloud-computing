const Pool = require('pg').Pool;

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'users',
  password: '123456',
  port: 5432,
});

// 1. Đọc dữ liệu từ bảng (SELECT query)
pool.query('SELECT * FROM profile ORDER BY id ASC', (error, results) => {
  if (error) {
    console.log(error);
    return;
  }
  console.log('--- Query Results ---');
  console.log(results.rows);
});

// 2. Thêm mới bản ghi (INSERT query)
const name = 'Shahid';
const email = 'shahid@codeforgeek.com';

pool.query(
  'INSERT INTO profile (name, email) VALUES ($1, $2)',
  [name, email],
  (error, results) => {
    if (error) {
      console.log(error);
      return;
    }
    console.log('--- Insert Results ---');
    console.log(results);
  }
);
