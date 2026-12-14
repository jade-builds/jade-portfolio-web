import { requireOwnerSession } from "@/lib/owner-guard";
import { redirect } from "next/navigation";
import { connection } from "next/server";

export const dynamic = "force-dynamic";

export default async function WorkspaceRootPage() {
  await connection();
  await requireOwnerSession({ callbackUrl: "/workspace/interview" });
  redirect("/workspace/interview");
}
