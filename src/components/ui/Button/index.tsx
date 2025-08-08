// Tremor Button [v1.0.0]

import { Slot } from '@radix-ui/react-slot';
import React from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

import { cn } from '@/lib/utils';
import { Loader2, LucideIcon } from 'lucide-react';

const buttonVariants = tv({
    base: [
        // base
        'relative cursor-pointer h-[40px] inline-flex items-center justify-center whitespace-nowrap rounded-md border px-4 py-2 text-center text-sm font-medium shadow-xs transition-all duration-100 ease-in-out',
        // disabled
        'disabled:pointer-events-none disabled:shadow-none',
        // focus
    ],
    variants: {
        variant: {
            base: [
                // border
                'border-transparent',
                // text color
                'text-[#1F2C3C] dark:text-[#1F2C3C]',
                // background color
                'bg-[#F0DB2B] dark:bg-[#F0DB2B]',
                // hover color
                'hover:bg-[#F0DB2B]/80 dark:hover:bg-[#F0DB2B]/80',
                // disabled
                'disabled:bg-[#F0DB2B]/60 disabled:text-gray-400',
                'dark:disabled:bg-[#F0DB2B]/60 dark:disabled:text-gray-400',
            ],
            primary: [
                // border
                'border-transparent',
                // text color
                'text-white dark:text-white',
                // background color
                'bg-blue-500 dark:bg-blue-500',
                // hover color
                'hover:bg-blue-600 dark:hover:bg-blue-600',
                // disabled
                'disabled:bg-blue-300 disabled:text-white',
                'dark:disabled:bg-blue-800 dark:disabled:text-blue-400',
            ],
            secondary: [
                // border
                'border-green-600 dark:border-green-600',
                // text color
                'text-green-600 dark:text-green-600',
                // background color
                'bg-white dark:bg-green-600',
                //hover color
                'hover:bg-white dark:hover:bg-white',
                // disabled
                'disabled:text-gray-400 disabled:border-gray-400',
                'dark:disabled:text-gray-400 dark:disabled:border-gray-400',
            ],
            light: [
                // base
                'shadow-none',
                // border
                'border-transparent',
                // text color
                'text-gray-900 dark:text-gray-50',
                // background color
                'bg-gray-200 dark:bg-gray-900',
                // hover color
                'hover:bg-gray-300/70 dark:hover:bg-gray-800/80',
                // disabled
                'disabled:bg-gray-100 disabled:text-gray-400',
                'dark:disabled:bg-gray-800 dark:disabled:text-gray-600',
            ],
            dark: [
                // base
                'shadow-none',
                // border
                'border-transparent',
                // text color
                'text-white dark:text-white',
                // background color
                'bg-[#1F2C3C] dark:bg-[#1F2C3C]',
                // hover color
                'hover:bg-[#1F2C3C] dark:hover:bg-[#1F2C3C]',
                // disabled
                'disabled:bg-[#1F2C3C] disabled:text-gray-400',
                'dark:disabled:bg-[#1F2C3C] dark:disabled:text-gray-600',
            ],
            ghost: [
                // base
                'shadow-none',
                // border
                'border-transparent',
                // text color
                'text-gray-900 dark:text-gray-50',
                // hover color
                'bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800/80',
                // disabled
                'disabled:text-gray-400',
                'dark:disabled:text-gray-600',
            ],
            destructive: [
                // text color
                'text-white',
                // border
                'border-transparent',
                // background color
                'bg-red-600 dark:bg-red-700',
                // hover color
                'hover:bg-red-700 dark:hover:bg-red-600',
                // disabled
                'disabled:bg-red-300 disabled:text-white',
                'dark:disabled:bg-red-950 dark:disabled:text-red-400',
            ],
        },
    },
    defaultVariants: {
        variant: 'primary',
    },
});

interface ButtonProps
    extends React.ComponentPropsWithoutRef<'button'>,
        VariantProps<typeof buttonVariants> {
    asChild?: boolean;
    isLoading?: boolean;
    loadingText?: string;
    icon?: LucideIcon;
    iconPosition?: 'left' | 'right';
    isFullWidth?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            asChild,
            isLoading = false,
            loadingText,
            className,
            disabled,
            variant,
            children,
            icon: Icon,
            iconPosition = 'left',
            isFullWidth = false,
            ...props
        }: ButtonProps,
        forwardedRef,
    ) => {
        const Component = asChild ? Slot : 'button';
        return (
            <Component
                ref={forwardedRef}
                className={cn(buttonVariants({ variant }), isFullWidth && 'w-full', className)}
                disabled={disabled || isLoading}
                tremor-id="tremor-raw"
                {...props}
            >
                {isLoading ? (
                    <span className="pointer-events-none flex shrink-0 items-center justify-center gap-1.5">
                        <Loader2 className="size-4 shrink-0 animate-spin" aria-hidden="true" />
                        <span className="sr-only">{loadingText ? loadingText : 'Loading'}</span>
                        {loadingText ? loadingText : children}
                    </span>
                ) : (
                    <>
                        {Icon && !isLoading && iconPosition === 'left' && (
                            <Icon className="size-4 shrink-0 mr-1" />
                        )}
                        {children}
                        {Icon && !isLoading && iconPosition === 'right' && (
                            <Icon className="size-4 shrink-0 ml-1" />
                        )}
                    </>
                )}
            </Component>
        );
    },
);

Button.displayName = 'Button';

export { Button, buttonVariants, type ButtonProps };
