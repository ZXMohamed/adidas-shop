import { cva } from "class-variance-authority";
import { cn } from "../../../../lib/utils";

const navButtonsClasses = cva("", {
    variants: {
        size: {
            sm: "flex justify-center flex-wrap [&>div,&>a]:bg-primary [&>div,&>a]:mx-[7px] [&>div,&>a]:my-[7px] [&>div,&>a]:inline-flex [&>div,&>a]:h-[50px] [&>div,&>a]:w-[50px] [&>div,&>a]:text-[20px] [&>div,&>a]:shadow-[var(--solid-button)]",
            lg: "flex h-[100px] w-[400px] justify-end gap-[30px] [&>div,&>a]:flex [&>div,&>a]:h-[60px] [&>div,&>a]:w-[60px] [&>div,&>a]:bg-accent [&>div,&>a]:text-[24px] [&>div,&>a]:shadow-[var(--glass-button)]",
        },
    },
    defaultVariants: {
        size: "sm",
    }
});

const NavButtons = ({ size, buttons, className }) => {
  return <section className={cn(navButtonsClasses({ size }), className)}>{buttons.map((button) => button)}</section>
};

export default NavButtons;