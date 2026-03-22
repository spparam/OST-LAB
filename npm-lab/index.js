const express = require("express");
const axios = require("axios");

const app = express();

app.get("/", (req, res) => {
    res.send("Server is running");
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});