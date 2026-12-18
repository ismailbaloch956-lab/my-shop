import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Product from "@/lib/models/Product";

const sampleProducts = [
  {
    name: "Premium Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    detail: "Wireless noise-cancelling headphones with 30-hour battery life.",
    price: 299,
    category: "Electronics",
  },
  {
    name: "Smart Watch",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
    detail: "Fitness tracking smartwatch with heart rate and GPS.",
    price: 199,
    category: "Electronics",
  },
  {
    name: "Leather Backpack",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
    detail: "Durable leather backpack with laptop compartment.",
    price: 149,
    category: "Accessories",
  },
  {
    name: "Running Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    detail: "Lightweight running shoes with cushioned sole.",
    price: 129,
    category: "Footwear",
  },
  {
    name: "Coffee Mug",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80",
    detail: "Ceramic coffee mug with ergonomic handle.",
    price: 25,
    category: "Home",
  },
  {
    name: "Desk Lamp",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&q=80",
    detail: "LED desk lamp with adjustable brightness.",
    price: 59,
    category: "Home",
  },
];

export async function GET() {
  try {
    await dbConnect();
    await Product.deleteMany({});
    const products = await Product.insertMany(sampleProducts);
    return NextResponse.json({
      success: true,
      message: `Seeded ${products.length} products`,
      data: products,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
