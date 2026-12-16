import mongoose from "mongoose";
const schema = new mongoose.Schema({
  key: { type: String, default: "main", unique: true },
  companyName: { type: String, default: "" },
  openingCash: { type: Number, default: 0 },
  cashStartDate: { type: String, default: "" },
  pictures: { type: [String], default: ["", "", ""] }
}, { timestamps: true });
export default mongoose.model("Setting", schema);
