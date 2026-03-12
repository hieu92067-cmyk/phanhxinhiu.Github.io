const express = require('express');
const app = express();
const http = require('http').Server(app);
const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log('Sòng bài đang chạy tại cổng ' + PORT);
});