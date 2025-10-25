const express = require('express');
const app = express();
const PORT = 3000;
const studentRoutes = require('./routes/studentRoutes');
require('./config/db');

app.use(express.json());
app.use('/students', studentRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
