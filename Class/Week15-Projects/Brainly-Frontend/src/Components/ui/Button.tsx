import type { ReactElement } from "react";

export interface ButtonProps {
    variants: "primary" | "secondary" | "success";
    size: "sm" | "md" | "lg";
    text: string;
    startIcon?: ReactElement;
    endIcon?: ReactElement;
    onClick?: () => void;
    fullWidth?: boolean;
    loading?: boolean;
    disabled?: boolean;
    className?: string;
}

const variantStyles = {
    "primary": "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 hover:from-purple-700 hover:to-blue-700 border-0",
    "secondary": "bg-white/70 backdrop-blur-sm text-purple-600 border border-purple-200 hover:bg-purple-50 hover:border-purple-300 shadow-md hover:shadow-lg",
    "success": "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/30 hover:from-green-700 hover:to-emerald-700 border-0"
}

const sizeStyles = {
    "sm": "py-3 px-6 text-sm",
    "md": "py-3.5 px-8 text-base",
    "lg": "py-4 px-10 text-lg"
}

const fullWidth = "w-full flex justify-center"

const defaultStyles = "rounded-xl flex justify-center items-center font-semibold font-noto-sans cursor-pointer transition-all duration-300 ease-in-out transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"

export const Button = (props: ButtonProps) => {
    const isDisabled = props.disabled || props.loading;
    
    return (
        <button
            className={`${variantStyles[props.variants]} ${defaultStyles} ${sizeStyles[props.size]} ${props.fullWidth ? fullWidth : ""} ${props.loading ? "opacity-60 pointer-events-none" : ""} ${props.className || ""}`} 
            onClick={props.onClick} 
            disabled={isDisabled}
        >
            {props.startIcon ? <div className="pr-2 flex items-center">{props.startIcon}</div> : null}
            {props.text}
            {props.endIcon ? <div className="pl-2 flex items-center">{props.endIcon}</div> : null}
        </button>
    )
}