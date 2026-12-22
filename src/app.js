const express = require('express');

const app = express();

function getNotes(req, res) {
    res.status(200).json({
        message: 'Notes endpoint',
        notes
    });
}

function deleteNoteByIndex(req, res) {
    const noteIndex = parseInt(req.params.index);

    deleteNote(noteIndex);

    res.status(200).json({
        message: `Note at index ${noteIndex} deleted successfully`,
        notes
    });
}

function updateNoteByIndex(req, res) {
    const noteIndex = parseInt(req.params.index);
    const updatedNote = req.body.note;

    updateNote(noteIndex, updatedNote);

    res.status(200).json({
        message: `Note at index ${noteIndex} updated successfully`,
        notes
    });
}

app.get('/notes', getNotes);
app.delete('/notes/:index', deleteNoteByIndex);
app.patch('/notes/:index', updateNoteByIndex);

module.exports = app;
