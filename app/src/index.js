
import express from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'poc-19', version: '1.0.0' });
});

app.get('/healthz', (req, res) => res.send('ok'));

app.listen(port, () => {
  console.log(`POC-19 service listening on port ${port}`);
});
