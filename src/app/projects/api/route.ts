import { NextResponse } from "next/server";
import { getProjects, createProject } from "@/services/projectService";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const pageIndex = parseInt(searchParams.get("pageIndex") || "1");
  const pageSize = parseInt(searchParams.get("pageSize") || "10");

  return NextResponse.json(await getProjects(pageIndex, pageSize));
}

export async function POST(req: Request) {
  const body = await req.json();
  const newProject = await createProject(body);
  return NextResponse.json(newProject);
}
