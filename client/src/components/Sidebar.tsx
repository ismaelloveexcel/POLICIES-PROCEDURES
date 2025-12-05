import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

export default function Sidebar() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Home" },
    { href: "/foundations", label: "Foundations" },
    { href: "/lifecycle", label: "Employee Lifecycle" },
    { href: "/templates", label: "Templates & Forms" },
    { href: "/workflow", label: "Policy Workflow" },
  ];

  return (
    <div className="w-[260px] h-screen border-r border-border bg-sidebar p-6 flex flex-col shrink-0">
      <h3 className="mb-6 font-bold text-xl tracking-tight text-foreground">Menu</h3>

      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            <a
              className={cn(
                "block px-4 py-2.5 rounded-lg text-sm transition-all duration-200",
                location === link.href
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              {link.label}
            </a>
          </Link>
        ))}
      </nav>
    </div>
  );
}
