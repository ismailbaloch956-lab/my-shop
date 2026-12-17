import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Category from "@/lib/models/Category";

const fallbackCategories = [
  { _id: "1", name: "Electronics" },
  { _id: "2", name: "Accessories" },
  { _id: "3", name: "Footwear" },
  { _id: "4", name: "Home" },
  { _id: "5", name: "iPhone Accessories" },
];

export async function GET() {
  try {
    await dbConnect();
    const categories = await Category.find({}).sort({ createdAt: -1 });
    if (categories.length > 0) {
      return NextResponse.json({ success: true, data: categories });
    }
    return NextResponse.json({ success: true, data: fallbackCategories });
  } catch (error) {
    return NextResponse.json({ success: true, data: fallbackCategories });
  }
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  try {
    await dbConnect();
    const category = await Category.create(body);
    return NextResponse.json({ success: true, data: category }, { status: 201 });
  } catch (error) {
    const fallbackCategory = {
      _id: Date.now().toString(),
      name: body.name || "New Category",
      createdAt: new Date().toISOString(),
    };
    fallbackCategories.push(fallbackCategory);
    return NextResponse.json({ success: true, data: fallbackCategory }, { status: 201 });
  }
}
