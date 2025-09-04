import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// Ensure this route runs on the Node.js runtime (not Edge)
export const runtime = "nodejs";

export async function POST(req) {
  try {
    // 1) Read multipart form data (works in App Router)
    const formData = await req.formData();
    const file = formData.get("image");

    if (!file || typeof file === "string") {
      return NextResponse.json({ success: false, error: "No file uploaded" });
    }

    // 2) Make sure target folder exists: /public/schoolImages
    const uploadDir = path.join(process.cwd(), "public", "schoolImages");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // 3) Convert to Buffer and save
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // give it a unique filename (timestamp + original name)
    const safeOriginal = file.name.replace(/\s+/g, "_");
    const filename = `${Date.now()}-${safeOriginal}`;

    fs.writeFileSync(path.join(uploadDir, filename), buffer);

    // 4) Return the saved filename (we store this in MySQL)
    return NextResponse.json({ success: true, filename });
  } catch (err) {
    console.error("Upload Error:", err);
    return NextResponse.json({ success: false, error: err.message });
  }
}
