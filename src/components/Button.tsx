import { ReactNode, ComponentPropsWithoutRef } from "react";

export const ButtonVariants = {
  primary:
    "h-10 shrink-0 bg-[#193247] px-5 text-[12px] text-white transition-colors duration-300 hover:bg-white/85 hover:text-[#193247]",
  circle:
    "flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-colors duration-300 hover:bg-white/85 hover:text-[#193247]",
  colorSwatch: "size-8 shrink-0 rounded-full border border-gray-300",
  sizeSwatch:
    "flex h-9 min-w-12 shrink-0 items-center justify-center whitespace-nowrap rounded-md border border-gray-300 bg-white px-3 text-sm text-navy transition-colors duration-200 hover:border-navy",
  quantity: "flex size-9 items-center justify-center text-navy transition-colors hover:bg-gray-100",
  addToBag: "h-12 w-full rounded-lg bg-[#193247] px-6 text-sm font-medium text-white",
};

type ButtonProps = {
  children?: ReactNode;
  variant?: keyof typeof ButtonVariants;
  onClick?: () => void;
} & Omit<ComponentPropsWithoutRef<"button">, "onClick" | "children">;

export const Button = ({
  children,
  variant = "primary",
  onClick,
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={`${ButtonVariants[variant]} cursor-pointer ${className ?? ""}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};
