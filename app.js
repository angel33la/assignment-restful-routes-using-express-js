const express = require('express');
const app = express();
const port = 8080;

// Middleware to parse JSON bodies
app.use(express.json());

app.get('/', (req, res) => {
    res.send({ "status": "ok" });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});