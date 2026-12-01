"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Blocks,
  Boxes,
  Building2,
  ChevronDown,
  GitBranch,
  History,
  LayoutTemplate,
  Menu,
  Palette,
  Rocket,
  SquareTerminal,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { Arrow } from "./ui/icons";

type Item = { label: string; desc: string; href: string; icon: LucideIcon };
type Group = { label: string; items: Item[] };

const groups: Group[] = [
  {
    label: "Product",
    items: [
      {
        label: "Components",
        desc: "48 accessible, themeable parts",
        href: "/components",
        icon: Boxes,
      },
      {
        label: "Design tokens",
        desc: "One palette for every part",
        href: "/tokens",
        icon: Palette,
      },
      {
        label: "CLI",
        desc: "Add parts from your terminal",
        href: "/cli",
        icon: SquareTerminal,
      },
    ],
  },
  {
    label: "Solutions",
    items: [
      {
        label: "Startups",
        desc: "Ship a polished UI this week",
        href: "/startups",
        icon: Rocket,
      },
      {
        label: "Design systems",
        desc: "A base you fully own",
        href: "/design-systems",
        icon: Blocks,
      },
      {
        label: "Agencies",
        desc: "Reuse parts across clients",
        href: "/agencies",
        icon: Building2,
      },
    ],
  },
  {
    label: "Resources",
    items: [
      {
        label: "Docs",
        desc: "Guides and API reference",
        href: "/docs",
        icon: BookOpen,
      },
      {
        label: "Accessibility",
        desc: "Keyboard and screen reader notes",
        href: "/accessibility",
        icon: LayoutTemplate,
      },
      {
        label: "Changelog",
        desc: "What shipped, release by release",
        href: "/changelog",
        icon: History,
      },
      {
        label: "Community",
        desc: "Questions, ideas, showcase",
        href: "/community",
        icon: Users,
      },
    ],
  },
];

export function BrandMark({ id = "an-orb" }: { id?: string }) {
  return (
    <svg
      className="an-mark"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#8fb8ff" />
          <stop offset="1" stopColor="#1b2438" />
        </radialGradient>
      </defs>
      <rect
        x="0.5"
        y="0.5"
        width="23"
        height="23"
        rx="6.5"
        fill="#0e0f11"
        stroke="rgba(255,255,255,0.16)"
      />
      <circle cx="12" cy="12" r="6.2" fill={`url(#${id})`} />
      <path
        d="M5 15.5c3.5 2.6 10 2.6 14 0"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="0.8"
        fill="none"
      />
    </svg>
  );
}

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Reveal in-page destinations (including collapsed <details>) on hash changes.
  useEffect(() => {
    function revealDestination() {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = document.getElementById(id);
      if (!target) return;
      let parent: HTMLElement | null = target;
      while (parent) {
        if (parent instanceof HTMLDetailsElement) parent.open = true;
        parent = parent.parentElement;
      }
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    }
    revealDestination();
    window.addEventListener("hashchange", revealDestination);
    return () => window.removeEventListener("hashchange", revealDestination);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpenGroup(null);
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenGroup(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [close]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const hoverOpen = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenGroup(label);
  };
  const hoverClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenGroup(null), 140);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`an-header ${scrolled || mobileOpen ? "is-scrolled" : ""}`}
      >
        <div className="an-left">
          <Link href="/" aria-label="AP UI home" className="an-brand">
            <BrandMark />
            <span>AP UI</span>
          </Link>
          <span className="an-divider" aria-hidden="true" />
          <nav aria-label="Main navigation" className="an-links">
            {groups.map((group) => {
              const open = openGroup === group.label;
              return (
                <div
                  key={group.label}
                  className="an-group"
                  onMouseEnter={() => hoverOpen(group.label)}
                  onMouseLeave={hoverClose}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node))
                      setOpenGroup(null);
                  }}
                >
                  <button
                    type="button"
                    className="an-trigger"
                    aria-expanded={open}
                    aria-haspopup="true"
                    aria-controls={`an-panel-${group.label}`}
                    onClick={() => setOpenGroup(open ? null : group.label)}
                  >
                    {group.label}
                    <ChevronDown
                      aria-hidden="true"
                      size={14}
                      strokeWidth={1.8}
                    />
                  </button>
                  <div
                    id={`an-panel-${group.label}`}
                    className="an-panel"
                    data-open={open}
                    hidden={!open}
                  >
                    {group.items.map(({ label, desc, href, icon: Icon }) => (
                      <a
                        key={label}
                        href={href}
                        className="an-item"
                        onClick={close}
                      >
                        <span className="an-item-icon">
                          <Icon
                            aria-hidden="true"
                            size={16}
                            strokeWidth={1.6}
                          />
                        </span>
                        <span className="an-item-text">
                          <b>{label}</b>
                          <small>{desc}</small>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
            <a
              className="an-plain"
              href="https://github.com/adedo-web/ap-uicomponents"
            >
              GitHub
            </a>
          </nav>
        </div>

        <div className="an-right">
          <a className="an-signin" href="#developers">
            Docs
          </a>
          <a className="an-cta" href="#start">
            <GitBranch aria-hidden="true" size={15} strokeWidth={1.8} />
            Get started
          </a>
          <button
            type="button"
            className="an-burger"
            aria-expanded={mobileOpen}
            aria-controls="an-mobile"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Sibling of the header: the header's backdrop-filter would otherwise become this fixed panel's containing block. */}
      <div
        id="an-mobile"
        className="an-mobile"
        data-open={mobileOpen}
        hidden={!mobileOpen}
      >
        {groups.map((group) => (
          <section key={group.label} aria-label={group.label}>
            <h2>{group.label}</h2>
            {group.items.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} onClick={close}>
                <Icon aria-hidden="true" size={18} strokeWidth={1.6} />
                {label}
              </a>
            ))}
          </section>
        ))}
        <section aria-label="GitHub">
          <a
            href="https://github.com/adedo-web/ap-uicomponents"
            onClick={close}
          >
            GitHub
          </a>
        </section>
        <a className="an-mobile-cta" href="#start" onClick={close}>
          Get started
        </a>
      </div>
    </>
  );
}

export function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let heroVisible = true,
      footerVisible = false;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target.id === "hero") heroVisible = entry.isIntersecting;
        else footerVisible = entry.isIntersecting;
      }
      setShow(!heroVisible && !footerVisible);
    });
    for (const id of ["hero", "footer"]) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, []);
  return (
    <div className={`sticky-cta ${show ? "shown" : ""}`} inert={!show}>
      <a className="button button-default button-default-size" href="#start">
        Start building <Arrow />
      </a>
    </div>
  );
}
