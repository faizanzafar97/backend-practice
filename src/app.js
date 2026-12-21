const express = require('express');
const app = express();

app.get('/notes', (req, res) => {
    res.status(200).json({ 
        message: 'Notes endpoint' ,
        notes : notes
    });
});

app.delete('/notes/:index', (req, res) => {
    const noteIndex = parseInt(req.params.index);
    deleteNote(noteIndex);
    res.status(200).json({
        message: `Note at index ${noteIndex} deleted successfully`,
        notes : notes
    });

    app.patch('/notes/:index', (req, res) => {
        const noteIndex = parseInt(req.params.index);
        const updatedNote = req.body.note;
        updateNote(noteIndex, updatedNote);
        res.status(200).json({
            message: `Note at index ${noteIndex} updated successfully`,
            notes : notes
        });
    });

});
module.exports = app;