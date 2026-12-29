const express = require('express');
const app = express();

app.use(express.json());

app.post("/create-post",async (req, res) => {
    const { title, content } = req.body;
    console.log(`Title: ${title}, Content: ${content}`);
    res.status(201).json({ message: "Post created successfully" });
});

module.exports = app;