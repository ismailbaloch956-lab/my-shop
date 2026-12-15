import { NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import Purchase from "@/lib/models/Purchase";

export async function GET() {
  try {
    await dbConnect();
    const purchases = await Purchase.find({})
      .populate("supplier", "name phone")
      .populate("product", "name price")
      .sort({ createdAt: -1 });
    if (purchases.length > 0) {
      return NextResponse.json({ success: true, data: purchases });
    }
    return NextResponse.json({ success: true, data: [] });
  } catch (error) {
    return NextResponse.json({ success: true, data: [] });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    
    // Calculate total amount
    const totalAmount = body.quantity * body.unitPrice;
    
    // Convert string IDs to ObjectIds
    const purchaseData = {
      ...body,
      supplier: new mongoose.Types.ObjectId(body.supplier),
      product: new mongoose.Types.ObjectId(body.product),
      totalAmount,
    };
    
    const purchase = await Purchase.create(purchaseData);
    
    // Populate the references for the response
    const populatedPurchase = await Purchase.findById(purchase._id)
      .populate("supplier", "name phone")
      .populate("product", "name price");
    
    return NextResponse.json({ success: true, data: populatedPurchase }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}