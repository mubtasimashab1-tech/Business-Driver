import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
  item: { type: String, required: true, trim: true },
  buy: { type: Number, required: true, min: 0 },
  sell: { type: Number, required: true, min: 0 }
}, { timestamps: true });
productSchema.index({ item: 1 }, { unique: true, collation: { locale: "en", strength: 2 } });
export default mongoose.model("Product", productSchema);
