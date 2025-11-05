import mongoose from "mongoose";

const BookSchema = new mongoose.Schema({
  title: String,
  author: String,
  description: String,
  genre: String,
  publishedYear: Number,
  createdBy:
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  image: String
}, { timestamps: true });

export default mongoose.model("Book", BookSchema);
