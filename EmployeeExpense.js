import mongoose from "mongoose";
const schema = new mongoose.Schema({
  date: { type: String, required: true },
  employee: { type: String, required: true, trim: true },
  type: { type: String, required: true, trim: true },
  amount: { type: Number, required: true, min: 0 }
}, { timestamps: true });
export default mongoose.model("EmployeeExpense", schema);
