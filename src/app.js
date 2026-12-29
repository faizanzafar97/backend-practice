const express = require('express');
const multer = require('multer');
const app = express();

app.use(express.json());
const upload = multer({storage: multer.memoryStorage()});


app.post("/create-post",upload.single("image"),async (req, res) => {
    const { title, content } = req.body;
    console.log(`Title: ${title}, Content: ${content}`);
    res.status(201).json({ message: "Post created successfully" });
});

module.exports = app;