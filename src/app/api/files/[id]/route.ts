import { readFile } from "node:fs/promises";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { currentUser, isStaff } from "@/lib/access";
import { uploadPath } from "@/lib/files";
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return new Response("Sign in required", { status: 401 });
  const { id } = await params;
  const [file] = await db.select().from(s.privateFile).where(eq(s.privateFile.id, id)).limit(1);
  if (!file) return new Response("File not found", { status: 404 });
  let allowed = file.ownerId === user.id || isStaff(user.role);
  if (!allowed && user.role === "employer") {
    const rows = await db
      .select({ id: s.application.id })
      .from(s.application)
      .innerJoin(s.job, eq(s.application.jobId, s.job.id))
      .innerJoin(s.company, eq(s.job.companyId, s.company.id))
      .where(
        and(
          eq(s.application.cvFileId, id),
          eq(s.application.sharedWithEmployer, true),
          eq(s.company.ownerId, user.id),
          eq(s.company.status, "approved"),
        ),
      )
      .limit(1);
    allowed = !!rows.length;
  }
  if (!allowed) return new Response("File not found", { status: 404 });
  try {
    const data = await readFile(uploadPath(file.storageName));
    return new Response(data, {
      headers: {
        "Content-Type": file.mime,
        "Content-Disposition": `attachment; filename="cv${file.storageName.endsWith("pdf") ? ".pdf" : ".docx"}"; filename*=UTF-8''${encodeURIComponent(file.originalName)}`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("File unavailable", { status: 404 });
  }
}
