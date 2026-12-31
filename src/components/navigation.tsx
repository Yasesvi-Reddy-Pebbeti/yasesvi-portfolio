"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Menu, X } from "lucide-react";
import { Monogram } from "./identity";
import { ThemeToggle } from "./theme";
const links = [
  ["Projects", "/projects"],
  ["Experience", "/#experience"],
  ["About", "/about"],
  ["Research", "/research"],
  ["Resume", "/resume"],
  ["Contact", "/#contact"],
];
export function Navigation() {
  const pathname = usePathname();
  function isCurrent(href: string) {
    return (
      !href.includes("#") &&
      (pathname === href || pathname.startsWith(href + "/"))
    );
  }
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  function close() {
    dialog.current?.close();
    trigger.current?.focus();
  }
  return (
    <header className="header">
      <div className="shell header-inner">
        <Link
          href="/"
          aria-label="Yasesvi Reddy Pebbeti — home"
          className="logo"
        >
          <Monogram />
        </Link>
        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              aria-current={isCurrent(href) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="nav-controls">
          <ThemeToggle />
          <button
            ref={trigger}
            className="icon-button menu-trigger"
            aria-label="Open navigation"
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            <Menu size={21} />
          </button>
        </div>
        <dialog
          ref={dialog}
          className="mobile-menu"
          aria-label="Navigation"
          onKeyDown={(event) => {
            if (event.key !== "Tab") return;
            const items = dialog.current?.querySelectorAll<HTMLElement>(
              "button:not([disabled]), a[href]",
            );
            if (!items?.length) return;
            const first = items[0];
            const last = items[items.length - 1];
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first.focus();
            }
          }}
          onClose={() => trigger.current?.focus()}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="mobile-menu-inner">
            <div className="menu-heading">
              <Monogram />
              <button
                autoFocus
                className="icon-button"
                onClick={close}
                aria-label="Close navigation"
              >
                <X />
              </button>
            </div>
            <nav aria-label="Mobile navigation">
              {links.map(([label, href], index) => (
                <Link
                  href={href}
                  key={label}
                  onClick={close}
                  tabIndex={0}
                  aria-current={isCurrent(href) ? "page" : undefined}
                >
                  <span className="mono">0{index + 1}</span>
                  {label}
                </Link>
              ))}
            </nav>
            <p className="mono">Yasesvi Reddy Pebbeti · United States</p>
          </div>
        </dialog>
      </div>
      <noscript>
        <nav
          className="shell no-script-nav"
          aria-label="Navigation without JavaScript"
        >
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              aria-current={isCurrent(href) ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </noscript>
    </header>
  );
}
