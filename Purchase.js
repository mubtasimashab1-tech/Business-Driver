import mongoose from "mongoose";
const schema = new mongoose.Schema({
  date: { type: String, required: true },
  item: { type: String, required: true },
  quantity: { type: Number, required: true, min: 0.001 },
  amount: { type: Number, default: 0 }
}, { timestamps: true });
export default mongoose.model("Purchase", schema);
