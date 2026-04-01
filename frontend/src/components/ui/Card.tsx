import type { ElementType, ComponentPropsWithoutRef, ReactNode } from "react";

type CardVariant = "default" | "elevated" | "glow";

type CardOwnProps<T extends ElementType = "div"> = {
  children: ReactNode;
  variant?: CardVariant;
  as?: T;
};

type CardProps<T extends ElementType = "div"> = CardOwnProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof CardOwnProps<T>>;

const variantClasses: Record<CardVariant, string> = {
  default: "card",
  elevated: "card-elevated",
  glow: "card-glow",
};

export const Card = <T extends ElementType = "div">({
  children,
  variant = "default",
  as,
  className,
  ...props
}: CardProps<T> & { className?: string }) => {
  const Tag = as ?? "div";
  return (
    <Tag
      className={`${variantClasses[variant]}${className ? ` ${className}` : ""}`}
      {...props}
    >
      {children}
    </Tag>
  );
};
