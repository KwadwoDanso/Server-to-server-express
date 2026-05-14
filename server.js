const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("The Daily Grind server is running.");
});

app.get("/api/fun-fact", async (req, res) => {
    try {
        const response = await axios.get(
            "https://uselessfacts.jsph.pl/api/v2/facts/random"
        );

        res.json({
            fact: response.data.text,
        });
    } catch (error) {
        console.error("Error fetching fun fact:", error.message);

        res.status(500).json({
            error: "Could not fetch fun fact",
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log(`Test the API at http://localhost:${PORT}/api/fun-fact`);
});