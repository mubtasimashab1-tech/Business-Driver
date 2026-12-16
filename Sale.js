import mongoose from "mongoose";
const saleSchema = new mongoose.Schema({
  date: { type: String, required: true },
  customer: { type: String, required: true, trim: true },
  item: { type: String, required: true, trim: true },
  quantity: { type: Number, required: true, min: 0.001 },
  unitPrice: { type: Number, required: true, min: 0 },
  amount: { type: Number, required: true, min: 0 },
  paid: { type: Number, required: true, min: 0 },
  cost: { type: Number, required: true, min: 0 }
}, { timestamps: true });
export default mongoose.model("Sale", saleSchema);
