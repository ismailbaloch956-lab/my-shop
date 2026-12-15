import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Product from "@/lib/models/Product";

const fallbackProducts = [
  { _id: "1", name: "Premium Headphones", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", detail: "Wireless noise-cancelling headphones with 30-hour battery life.", price: 299, category: "Electronics" },
  { _id: "2", name: "Smart Watch", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", detail: "Fitness tracking smartwatch with heart rate and GPS.", price: 199, category: "Electronics" },
  { _id: "3", name: "Leather Backpack", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80", detail: "Durable leather backpack with laptop compartment.", price: 149, category: "Accessories" },
  { _id: "4", name: "Running Shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", detail: "Lightweight running shoes with cushioned sole.", price: 129, category: "Footwear" },
  { _id: "5", name: "Coffee Mug", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80", detail: "Ceramic coffee mug with ergonomic handle.", price: 25, category: "Home" },
  { _id: "6", name: "Desk Lamp", image: "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=400&q=80", detail: "LED desk lamp with adjustable brightness.", price: 59, category: "Home" },
];

export async function GET() {
  try {
    await dbConnect();
    const products = await Product.find({}).sort({ createdAt: -1 });
    if (products.length > 0) {
      return NextResponse.json({ success: true, data: products });
    }
    return NextResponse.json({ success: true, data: fallbackProducts });
  } catch (error) {
    return NextResponse.json({ success: true, data: fallbackProducts });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const product = await Product.create(body);
    return NextResponse.json({ success: true, data: product }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}
