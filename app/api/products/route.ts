import { NextRequest, NextResponse } from "next/server";

// Using external API as per assignment requirements
const EXTERNAL_API = "https://dummyjson.com/products";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const sort = searchParams.get("sort"); // "price-asc" or "price-desc"

    // Fetch all products from external API
    const response = await fetch(`${EXTERNAL_API}?limit=100`);
    const data = await response.json();
    let products = data.products;

    // Transform to match our schema
    products = products.map((product: any) => ({
      _id: product.id.toString(),
      name: product.title,
      category: product.category,
      price: product.price,
      originalPrice: product.price * 1.3, // Add 30% markup for original price
      stock: product.stock,
      rating: product.rating,
      reviews: Math.floor(Math.random() * 500) + 10,
      image: product.thumbnail,
      description: product.description,
      vendorId: "external_api",
    }));

    // Apply search filter
    if (search) {
      const searchLower = search.toLowerCase();
      products = products.filter(
        (p: any) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
      );
    }

    // Apply category filter
    if (category && category !== "all") {
      products = products.filter(
        (p: any) => p.category.toLowerCase().replace(/[-\s]/g, '') === category.toLowerCase().replace(/[-\s]/g, '')
      );
    }

    // Apply sorting
    if (sort === "price-asc") {
      products.sort((a: any, b: any) => a.price - b.price);
    } else if (sort === "price-desc") {
      products.sort((a: any, b: any) => b.price - a.price);
    }

    // Pagination
    const total = products.length;
    const skip = (page - 1) * limit;
    const paginatedProducts = products.slice(skip, skip + limit);

    // Get unique categories from all products for filter display
    const allCategories = [...new Set(data.products.map((p: any) => p.category))].sort();

    return NextResponse.json({
      products: paginatedProducts,
      categories: allCategories,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get products error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Keep POST for potential future use, but not required for assignment
    const productData = await request.json();
    
    return NextResponse.json({
      message: "Product creation is not available with external API",
      note: "Using read-only external API for assignment requirements"
    }, { status: 501 });
  } catch (error) {
    console.error("Create product error:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
