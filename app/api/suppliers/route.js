import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Supplier from "@/lib/models/Supplier";

const fallbackSuppliers = [
  { _id: "1", name: "ABC Supplies", phone: "123-456-7890", initialBalance: 0 },
  { _id: "2", name: "XYZ Traders", phone: "098-765-4321", initialBalance: 500 },
];

export async function GET() {
  try {
    await dbConnect();
    const suppliers = await Supplier.find({}).sort({ createdAt: -1 });
    if (suppliers.length > 0) {
      return NextResponse.json({ success: true, data: suppliers });
    }
    return NextResponse.json({ success: true, data: fallbackSuppliers });
  } catch (error) {
    return NextResponse.json({ success: true, data: fallbackSuppliers });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const supplier = await Supplier.create(body);
    return NextResponse.json({ success: true, data: supplier }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}
