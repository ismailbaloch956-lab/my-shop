import { NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import Sale from "@/lib/models/Sale";

const fallbackSales = [];

export async function GET() {
  try {
    await dbConnect();
    const sales = await Sale.find({})
      .populate("customer", "name phone")
      .populate("product", "name price")
      .sort({ createdAt: -1 });
    if (sales.length > 0) {
      return NextResponse.json({ success: true, data: sales });
    }
    return NextResponse.json({ success: true, data: fallbackSales });
  } catch (error) {
    return NextResponse.json({ success: true, data: fallbackSales });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();

    const totalAmount = body.quantity * body.unitPrice;

    const saleData = {
      ...body,
      customer: mongoose.Types.ObjectId.isValid(body.customer)
        ? new mongoose.Types.ObjectId(body.customer)
        : body.customer,
      product: mongoose.Types.ObjectId.isValid(body.product)
        ? new mongoose.Types.ObjectId(body.product)
        : body.product,
      totalAmount,
    };

    const sale = await Sale.create(saleData);

    const populatedSale = await Sale.findById(sale._id)
      .populate("customer", "name phone")
      .populate("product", "name price");

    return NextResponse.json({ success: true, data: populatedSale }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}
