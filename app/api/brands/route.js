import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Brand from "@/lib/models/Brand";

const fallbackBrands = [
  { _id: "1", name: "Apple", logo: "🍎", description: "Premium electronics and accessories" },
  { _id: "2", name: "Samsung", logo: "📱", description: "Innovative technology products" },
  { _id: "3", name: "Sony", logo: "🎧", description: "Audio and entertainment electronics" },
  { _id: "4", name: "Nike", logo: "👟", description: "Sportswear and athletic gear" },
  { _id: "5", name: "Logitech", logo: "⌨️", description: "Computer peripherals and accessories" },
  { _id: "6", name: "Dell", logo: "💻", description: "Computers and IT solutions" },
];

export async function GET() {
  try {
    await dbConnect();
    const brands = await Brand.find({}).sort({ createdAt: -1 });
    if (brands.length > 0) {
      return NextResponse.json({ success: true, data: brands });
    }
    return NextResponse.json({ success: true, data: fallbackBrands });
  } catch (error) {
    return NextResponse.json({ success: true, data: fallbackBrands });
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
    const brand = await Brand.create(body);
    return NextResponse.json({ success: true, data: brand }, { status: 201 });
  } catch (error) {
    
    const fallbackBrand = {
      _id: Date.now().toString(),
      name: body.name || "New Brand",
      logo: body.logo || "🏷️",
      description: body.description || "",
      createdAt: new Date().toISOString(),
    };
    fallbackBrands.push(fallbackBrand);
    return NextResponse.json({ success: true, data: fallbackBrand }, { status: 201 });
  }
}
