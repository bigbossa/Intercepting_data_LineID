const express = require('express');
const app = express();

app.use(express.json());

// route เอาไว้เช็กว่า server ทำงาน
app.get('/', (req, res) => {
  res.send('Server is running');
});

// webhook ที่ LINE จะเรียก
app.post('/webhook', (req, res) => {
  console.log('LINE webhook:', JSON.stringify(req.body, null, 2));
  res.sendStatus(200);
});

app.listen(3200, () => {
  console.log('Server running on port 3200');
});
