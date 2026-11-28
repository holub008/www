const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 8080;

app.use('/', express.static(path.join(__dirname, '../dist'), {
  setHeaders: (res, filePath) => {
    if (!filePath.endsWith('.html')) {
      const ext = path.extname(filePath);
      if (!ext) {
        res.setHeader('Content-Type', 'text/html');
      }
    }
  },
}));

app.get('*', (req, res) => {
  res.status(404).sendFile(path.join(__dirname, '../dist/not_found.html'));
});

app.listen(port, () => console.log(`Listening on port ${port}`));
