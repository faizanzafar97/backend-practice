const express = require('express');
const app = express();
const Note = require('./models/note.model');

app.use(express.json());


app.post('/notes', async (req, res) => {
    const data=req.body;
   await Note.create({
        title:data.title,
        description: data.description
    })
    res.status(200).json({message:'Note created successfully'});
});

app.get('/notes', async (req, res) => {
    const notes=await Note.find();
    res.status(200).json(notes);
});

app.delete('/notes/:id', async (req, res) => {
    const id=req.params.id;
    await Note.findOneAndDelete(id);
    res.status(200).json({message:'Note deleted successfully'});
});

module.exports = app;