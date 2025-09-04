import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await pool.query("SELECT 1 + 1 AS result");
    return NextResponse.json({ success: true, db_result: rows[0].result });
  } catch (error) {
    console.error("DB Connection Error:", error);
    return NextResponse.json({ success: false, error: error.message });
  }
}
