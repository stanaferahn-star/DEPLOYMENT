import mongoose from "mongoose";

//creation of a schema
//creatin of a model based off of that schema
const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    content: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, //this will give you the createdAt and updatedAt
  },
);

const Note = mongoose.model("Note", noteSchema);

export default Note;
