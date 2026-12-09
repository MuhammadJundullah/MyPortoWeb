import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getOwnerId } from "@/lib/portfolio-owner";

export async function POST(request: NextRequest) {
  const { paths, tags } = await request.json();

  if (!(await getOwnerId(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    if (paths) {
      paths.forEach((path: string) => revalidatePath(path));
    }
    if (tags) {
      tags.forEach((tag: string) => revalidateTag(tag));
    }

    return NextResponse.json({
      success: true,
      revalidated: { paths, tags },
      now: Date.now(),
    });
  } catch {
    return NextResponse.json({ error: "Revalidation failed" }, { status: 500 });
  }
}
