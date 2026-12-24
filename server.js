const express = require('express');
const converterRoutes = require('./routes/converterRoutes');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.text({ type: ['text/plain', 'application/xml', 'text/xml', 'text/yaml', 'application/x-yaml'] }));

app.use(express.static('public'));

app.use('/api/convert', converterRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});