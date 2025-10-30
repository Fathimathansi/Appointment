const express = require('express');
const cors = require('cors');
require('./db');
const Route = require('./Route');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json()); // ✅ parses incoming JSON
app.use('/', Route);

app.listen(PORT, () => {
  console.log(` Server connected on port ${PORT}`);
});
