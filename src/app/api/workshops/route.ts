import { NextResponse } from "next/server";
import { listWorkshops } from "@/lib/workshops";

export async function GET() {
  const workshops = await listWorkshops();
  return NextResponse.json({ workshops });
}
