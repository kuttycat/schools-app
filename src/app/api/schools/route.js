import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

// Handle POST request → Add new school
export async function POST(request) {
  try {
    // Parse form data (JSON body)
    const { name, address, city, state, contact, email_id, image } = await request.json();

    // Insert into MySQL
    const [result] = await pool.query(
      "INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, address, city, state, contact, email_id, image]
    );

    return NextResponse.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error("Error inserting school:", error);
    return NextResponse.json({ success: false, error: error.message });
  }
}

// Handle GET request → Fetch all schools
export async function GET() {
  try {
    const [rows] = await pool.query("SELECT * FROM schools");
    return NextResponse.json({ success: true, schools: rows });
  } catch (error) {
    console.error("Error fetching schools:", error);
    return NextResponse.json({ success: false, error: error.message });
  }
}
