import mongoose from "mongoose";
const schema = new mongoose.Schema({
  date: { type: String, required: true },
  customer: { type: String, required: true, trim: true },
  amount: { type: Number, required: true, min: 0.01 }
}, { timestamps: true });
export default mongoose.model("Payment", schema);
