import mongoose from "mongoose";
const inventorySchema = new mongoose.Schema({
  item: { type: String, required: true, trim: true },
  quantity: { type: Number, default: 0, min: 0 },
  alertAt: { type: Number, default: 5, min: 0 }
}, { timestamps: true });
inventorySchema.index({ item: 1 }, { unique: true, collation: { locale: "en", strength: 2 } });
export default mongoose.model("Inventory", inventorySchema);
