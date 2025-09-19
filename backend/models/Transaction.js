import mongoose from "mongoose";

const TransactionSchema = new mongoose.Schema({
  type: { type: String, enum: ["income","expense"], required: true },
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  note: { type: String },
  date: { type: Date, default: Date.now },
  userId: { type: String } // optional for single-user demo
});

export default mongoose.model("Transaction", TransactionSchema);
