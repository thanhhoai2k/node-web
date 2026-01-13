const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

// Phục vụ file tĩnh từ thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// Route chính trả về index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route test (optional)
app.get('/api/hello', (req, res) => {
  res.json({ message: '🚀 Web MQTT Counter đang online!' });
});

app.listen(PORT, () => {
  console.log(`Server chạy trên port ${PORT}`);
});