"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Invoices", href: "/dashboard/invoices" },
  { name: "Customers", href: "/dashboard/customers" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <>
      {links.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.name}
            href={link.href}
            className={[
              "rounded-md px-3 py-2 text-sm font-medium transition-colors",
              "hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400",
              isActive ? "bg-slate-200 text-slate-900" : "text-slate-700",
            ].join(" ")}
          >
            {link.name}
          </Link>
        );
      })}
    </>
  );
}

