import express from "express";
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} from "../../controllers/notesControllers.js";

const router = express.Router();

// this is where our endpoints will go to
router.get("/", getAllNotes);

router.get("/:id", getNoteById);

router.post("/", createNote);

router.put("/:id", updateNote);

router.delete("/:id", deleteNote);

export default router;

// app.get("/api/v1/notes", (req, res) => {
//     res.status(200).send("you got ten notes")
// });

// app.post("/api/v1/notes", (req, res) => {
//     res.status(201).json({message:"message created successfully"})
// });

// app.put("/api/v1/notes/:id", (req, res) => {
//     res.status(200).json({message:"notes updated successfully"})
// })

// app.delete("/api/v1/notes/:id", (req, res) => {
//     res.status(200).json({message:"notes deleted successfully"})
// })
