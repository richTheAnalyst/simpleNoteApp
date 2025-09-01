import express from "express";
import Note from "../../models/Notes.js";


export async function getAllNotes(req, res) {
  try {
    const notes = await Note.find();
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error fetching notes:", error);
    res.status(500).json({ message: "Error fetching notes" });
    
  }
}

export async function createNote(req, res) {
  try {
    const { title, content } = req.body;
    const newNote = new Note({ title, content});
    await newNote.save();
    res.status(201).json({ newNote, message: "Note created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error creating note", error });
    
  }
}

export async function updateNote(req, res) {
  try {
    const { title, content } = req.body;
    const { id } = req.params;
    const updatedNote = await Note.findByIdAndUpdate(id, { title, content }, { new: true });
    
    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({ message: "Note updated successfully", updatedNote });
  } catch (error) {
    res.status(500).json({ message: "Error updating note" });
    console.error("Error updating note:", error);
  }
}

export async function deleteNote(req, res) {
  try {
    const { id } = req.params;
    const deletedNote = await Note.findByIdAndDelete(id);
    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(204).send("Notes deleted successfully");
  } catch (error) {
    res.status(500).json({ message: "Error deleting note" });
  }
}