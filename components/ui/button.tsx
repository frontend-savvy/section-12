import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-[#6B6EB8]/50 focus-visible:ring-[#6B6EB8]/50 focus-visible:ring-[3px] shadow-sm",
  {
    variants: {
      variant: {
        default: "bg-[#837FCB] text-white hover:bg-[#746FD1] rounded-md",
        // Primary family: #837FCB base → matching hover, focus, active
        primary:
          "rounded-full bg-[#837FCB] text-white hover:bg-[#746FD1] active:bg-[#6B6EB8] focus-visible:ring-[#6B6EB8]/50 shadow-md",
        // Secondary family: #E5E7EB → #D1D5DB → #9CA3AF
        secondary:
          "rounded-md bg-[#E5E7EB] text-[#1F2937] hover:bg-[#D1D5DB] active:bg-[#9CA3AF]",
        destructive:
          "bg-[#EF4444] text-white hover:bg-[#DC2626] active:bg-[#B91C1C] rounded-md",
        outline:
          "border border-[#D1D5DB] bg-white text-[#374151] hover:bg-[#F9FAFB] active:bg-[#F3F4F6] rounded-md",
        ghost:
          "text-[#374151] hover:bg-[#F3F4F6] active:bg-[#E5E7EB] rounded-md",
        link: "text-[#837FCB] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
      block: {
        true: "w-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      block: false,
    },
  },
);

interface ButtonProps
  extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({
  className,
  variant = "default",
  size = "default",
  block = false,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      className={cn(buttonVariants({ variant, size, block, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
