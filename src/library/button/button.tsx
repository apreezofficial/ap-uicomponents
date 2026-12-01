import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "soft" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

/**
 * Button. Native <button>, so keyboard and screen-reader behaviour come for free.
 * Pass `disabled` to block interaction; it also removes the button from the tab order.
 */
export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`ap-button ap-button-${variant} ap-button-${size} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
