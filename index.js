const express = require("express");

const app = express();
const PORT = 3000;

let counter = 1; // starting number

// webhook endpoint
app.get("/webhook", (req, res) => {

    const now = new Date();

    const value = String(counter).padStart(4, "0"); // 4 digit number

    const data = {
        value: value,
        timestamp: now.getTime(),        // Unix timestamp (ms)
        time: now.toISOString()          // readable time
    };

    counter++;

    if (counter > 9999) {
        counter = 1;
    }

    res.json(data);
});

// health check
app.get("/", (req, res) => {
    res.send("ESP32 Webhook API Running");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
