"use client";
import Link from "next/link";
import { useRef } from "react";
import { Menu, X } from "lucide-react";
import { Monogram } from "./identity";
import { ThemeToggle } from "./theme";
const links = [
  ["Work", "/#work"],
  ["About", "/#about"],
  ["Experience", "/#experience"],
  ["Research", "/research"],
  ["Resume", "/resume"],
  ["Contact", "/#contact"],
];
export function Navigation() {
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
            <Link key={label} href={href}>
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
                <Link href={href} key={label} onClick={close} tabIndex={0}>
                  <span className="mono">0{index + 1}</span>
                  {label}
                </Link>
              ))}
            </nav>
            <p className="mono">Yasesvi Reddy Pebbeti · United States</p>
          </div>
        </dialog>
      </div>
    </header>
  );
}
