import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import badge from "@/assets/inpse-badge.webp";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/news", label: "Newsletter" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact Us" },
] as const;

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return NAV_LINKS.map(({ to, label }) => (
    <li key={to}>
      <Link
        to={to}
        {...(onNavigate ? { onClick: onNavigate } : {})}
        activeOptions={{ exact: to === "/", includeSearch: false }}
        className="flex min-h-11 items-center rounded-lg px-4 font-bold transition-colors"
        activeProps={{ className: "bg-primary text-primary-foreground" }}
        inactiveProps={{ className: "text-primary hover:bg-muted" }}
      >
        {label}
      </Link>
    </li>
  ));
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 bg-background">
      <div className="shell flex h-18 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-lg"
          onClick={() => setOpen(false)}
          aria-label="INPSE home"
        >
          <img src={badge} alt="" width={576} height={576} className="h-14 w-auto" />
          <span className="font-display text-2xl">INPSE</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            <NavLinks />
          </ul>
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      {open ? (
        <nav id="mobile-menu" aria-label="Main" className="border-t-2 md:hidden">
          <ul className="shell grid gap-1 py-3">
            <NavLinks onNavigate={() => setOpen(false)} />
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
