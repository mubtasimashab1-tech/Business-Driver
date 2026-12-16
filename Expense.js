import mongoose from "mongoose";
const schema = new mongoose.Schema({
  date: { type: String, required: true },
  category: { type: String, required: true, trim: true },
  note: { type: String, default: "" },
  amount: { type: Number, required: true, min: 0 }
}, { timestamps: true });
export default mongoose.model("Expense", schema);
