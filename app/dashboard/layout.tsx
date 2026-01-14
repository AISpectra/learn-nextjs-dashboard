import NavLinks from "../ui/dashboard/nav-links";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r p-4">
        <h2 className="mb-6 text-lg font-semibold">Dashboard</h2>

        <nav className="flex flex-col gap-2">
          <NavLinks />
        </nav>
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
