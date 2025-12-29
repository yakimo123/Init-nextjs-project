import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
    {
        variants: {
            variant: {
                default:
                    'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90',
                destructive:
                    'bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
                outline:
                    'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
                secondary:
                    'bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80',
                ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
                link: 'text-primary underline-offset-4 hover:underline',
            },
            size: {
                default: 'h-9 px-4 py-2 has-[>svg]:px-3',
                sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
                lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
                icon: 'size-9',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    },
);

function Button({
    className,
    variant,
    size,
    asChild = false,
    ...props
}: React.ComponentProps<'button'> &
    VariantProps<typeof buttonVariants> & {
        asChild?: boolean;
    }) {
    const Comp = asChild ? Slot : 'button';

    return (
        <Comp
            data-slot="button"
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        />
    );
}
interface ButtonArrowProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    title: string;
    className?: string;
    classNameIcon?: string;
    isMovingBackground?: boolean;
    onClick?: () => void;
}

const ButtonArrow = ({
    title,
    className = '',
    classNameIcon = '',
    onClick,
    isMovingBackground = true,
    ...props
}: ButtonArrowProps) => {
    return (
        <button
            className={cn(
                'group relative backdrop-blur-sm  inline-flex items-center justify-center lg:gap-4 gap-2 px-2 py-2 rounded-[50px] overflow-hidden bg-[#00000066] text-[#FCF8C9] font-base text-base shadow-md cursor-pointer transition-all duration-[300ms] hover:text-black',
                className,
            )}
            onClick={onClick}
            {...props}
        >
            {/* Gradient Moving Background */}
            {isMovingBackground && (
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-[300ms] absolute inset-0 z-0 w-[200%] ">
                    <motion.div
                        className="w-full h-full"
                        style={{
                            left: 0,
                            background:
                                'linear-gradient(to right, #FAF3AF 0%, #FCD134 32.9%, #F9B21A 65.8%, #F9B21A 100%)',
                        }}
                        animate={{ x: ['-50%', '0%'] }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: 'mirror',
                                duration: 1,
                                ease: 'linear',
                            },
                            opacity: { duration: 0.2 },
                        }}
                    />
                </div>
            )}
            {/* Text */}
            <span className="z-10 relative font-[600] whitespace-nowrap lg:text-[20px] text-[16px] lg:pl-5 pl-3">
                {title}
            </span>
            {/* Icon */}
            <div
                className={cn(
                    'relative z-10 flex items-center justify-center lg:w-11 lg:h-11 w-8 h-8 bg-[#F6F500] rounded-[100%] transition-colors',
                    'duration-[300ms] group-hover:bg-[#12110C66] group-hover:text-[#FCF8C9] text-black',
                    classNameIcon,
                )}
            >
                <ArrowRight className="lg:h-8 lg:w-8 h-6 w-6 transition-transform duration-[300ms] -rotate-45 group-hover:rotate-0" />
            </div>
        </button>
    );
};
export { Button, buttonVariants, ButtonArrow };
