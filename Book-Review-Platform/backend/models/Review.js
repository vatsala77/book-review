import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema({
  book: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book"
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  rating: {
    type: Number,
    required: true
  },
  text: {
    type: String
  },
}, { timestamps: true });

export default mongoose.model("Review", ReviewSchema);
