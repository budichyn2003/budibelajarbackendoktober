const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'labkom2025!./', // ganti dengan password MySQL kamu
  database: 'belajar_backend'
});

db.connect((err) => {
  if (err) {
    console.error('Gagal konek ke database:', err);
  } else {
    console.log('✅ MySQL Connected!');
  }
});

module.exports = db;
