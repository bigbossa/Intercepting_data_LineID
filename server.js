const express = require('express');
const app = express();

app.use(express.json());

app.post('/webhook', (req, res) => {
  console.log('LINE ส่งมา:', JSON.stringify(req.body, null, 2));
  res.sendStatus(200);
});

app.listen(3200, () => {
  console.log('Server running on port 3200');
});
