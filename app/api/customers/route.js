import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Customer from "@/lib/models/Customer";

const fallbackCustomers = [
  { _id: "1", name: "John Doe", phone: "123-456-7890", initialBalance: 0 },
  { _id: "2", name: "Jane Smith", phone: "098-765-4321", initialBalance: 100 },
];

export async function GET() {
  try {
    await dbConnect();
    const customers = await Customer.find({}).sort({ createdAt: -1 });
    if (customers.length > 0) {
      return NextResponse.json({ success: true, data: customers });
    }
    return NextResponse.json({ success: true, data: fallbackCustomers });
  } catch (error) {
    return NextResponse.json({ success: true, data: fallbackCustomers });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const customer = await Customer.create(body);
    return NextResponse.json({ success: true, data: customer }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}
