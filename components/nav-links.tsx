"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useState } from "react";
import { navItems } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  // Routes stay mounted (hidden) between navigations, so reset the menu
  // when this component is hidden instead of relying on unmount.
  useLayoutEffect(() => () => setOpen(false), []);

  // Close on Escape and lock page scroll while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <nav aria-label="Main">
      {/* Desktop */}
      <ul className="hidden items-center gap-7 md:flex">
        {navItems.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`link-underline text-sm transition-colors ${
                  active ? "text-ink" : "text-stone hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Mobile */}
      <button
        type="button"
        className="-mr-2 flex h-10 items-center gap-2 px-2 text-sm md:hidden"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{open ? "Close" : "Menu"}</span>
        <span aria-hidden className="relative block h-3 w-5">
          <span
            className={`absolute left-0 h-px w-5 bg-ink transition-transform ${
              open ? "top-1.5 rotate-45" : "top-0.5"
            }`}
          />
          <span
            className={`absolute left-0 h-px w-5 bg-ink transition-transform ${
              open ? "top-1.5 -rotate-45" : "top-2.5"
            }`}
          />
        </span>
      </button>

      <div
        id={menuId}
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 z-40 bg-paper md:hidden"
      >
        <ul className="flex flex-col px-6 pt-6">
          {navItems.map((item) => (
            <li key={item.href} className="border-b border-line">
              <Link
                href={item.href}
                onNavigate={() => setOpen(false)}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="block py-4 font-serif text-3xl aria-[current=page]:italic"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
