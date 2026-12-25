import { redirect } from "next/navigation";
import { getVerifiedAppSession } from "@/lib/auth/session";
import { WorkspaceProvider } from "@/components/dashboard/workspace-store";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export const dynamic = "force-dynamic";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getVerifiedAppSession();
  if (!session) {
    redirect("/login?next=/app");
  }

  return (
    <WorkspaceProvider session={session}>
      <DashboardShell>{children}</DashboardShell>
    </WorkspaceProvider>
  );
}
