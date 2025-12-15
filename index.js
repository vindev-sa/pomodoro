const express = require('express');
const app = express();

app.use('/static', (express.static(__dirname + '/public/')));

app.get('/', (req, res, next) => {
    res.sendFile(__dirname + '/index.html');
});

app.listen(3000, error => console.log(error || "App running in http://localhost:3000"));