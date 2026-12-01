import type { ReactNode, ButtonHTMLAttributes } from "react";
import { ComponentIcon } from "./icons";
export function Button({
  children,
  variant = "default",
  size = "default",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "soft" | "ghost";
  size?: "sm" | "default" | "lg";
}) {
  return (
    <button
      className={`button button-${variant} button-${size} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
export function ButtonLink({
  children,
  href,
  soft = false,
  small = false,
}: {
  children: ReactNode;
  href: string;
  soft?: boolean;
  small?: boolean;
}) {
  return (
    <a
      className={`button button-${soft ? "soft" : "default"} button-${small ? "sm" : "lg"}`}
      href={href}
    >
      {children}
    </a>
  );
}
export function Card({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`card ${className}`}>
      {children}
    </section>
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="type-eyebrow accessible-eyebrow">{children}</p>;
}
export function Rails({ children }: { children: ReactNode }) {
  return <div className="rails">{children}</div>;
}
export function RankedList({
  title,
  items,
}: {
  title: string;
  items: [string, number][];
}) {
  return (
    <div className="ranked-list">
      <h3 className="type-h3">{title}</h3>
      <ol>
        {items.map(([name, count], i) => (
          <li key={name}>
            <a href={`#component-${name.toLowerCase().replaceAll(" ", "-")}`}>
              <span className="ranked-name">
                <span className="rank">{i + 1}</span>
                <span className="component-icon" aria-hidden="true">
                  <ComponentIcon name={name} />
                </span>
                {name}
              </span>
              <span>{count}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
