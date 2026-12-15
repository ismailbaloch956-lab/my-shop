import mongoose from "mongoose";

const SaleSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.Mixed, required: true },
    customer: { type: mongoose.Schema.Types.Mixed, required: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true, min: 0 },
    totalAmount: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ["pending", "delivered", "cancelled"], default: "pending" },
    saleDate: { type: Date, default: Date.now },
    notes: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Sale || mongoose.model("Sale", SaleSchema);
