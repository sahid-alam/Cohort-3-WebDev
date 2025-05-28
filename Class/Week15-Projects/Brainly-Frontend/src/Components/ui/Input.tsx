interface InputProps {
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder: string;
    className?: string;
    type?: string;
    label: string;
    error?: string;
    disabled?: boolean;
    variant?: 'default' | 'glass' | 'minimal' | 'gradient';
    reference?: any;
}

export const Input = ({ 
    placeholder, 
    className = "",
    type = "text",
    label,
    error,
    disabled = false,
    variant = 'default',
    reference
}: InputProps) => {
    const baseStyles = "font-noto-sans w-full px-4 py-3 text-gray-800 placeholder-gray-500 transition-all duration-300 ease-in-out outline-none focus:ring-2 focus:ring-offset-2";
    
    const variantStyles = {
        default: "bg-white border-2 border-gray-200 rounded-xl hover:border-gray-300 focus:border-blue-500 focus:ring-blue-500/20 shadow-sm hover:shadow-md ",
        glass: "bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl hover:bg-white/20 focus:bg-white/20 focus:border-white/40 focus:ring-white/20 shadow-lg text-white placeholder-white/70",
        minimal: "bg-transparent border-0 border-b-2 border-gray-300 rounded-none hover:border-gray-400 focus:border-blue-500 focus:ring-0 focus:ring-offset-0 px-0 py-2",
        gradient: "bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-transparent rounded-lg hover:from-blue-100 hover:to-purple-100 focus:from-white focus:to-white focus:border-blue-500 focus:ring-blue-500/20"
    };
    
    const disabledStyles = "opacity-60 cursor-not-allowed bg-gray-100 border-gray-200";
    
    const inputClasses = `
        ${baseStyles} 
        ${variantStyles[variant]} 
        ${disabled ? disabledStyles : ''} 
        ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''} 
        ${className}
    `.trim();

    return (
        <div className="space-y-2 mb-2">
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                </label>
            )}
            <div className="relative">
                <input 
                    type={type}
                    className={inputClasses}
                    placeholder={placeholder}
                    disabled={disabled}
                    ref={reference}
                />
                {error && (
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                        <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                    </div>
                )}
            </div>
            {error && (
                <p className="text-sm text-red-600 mt-1 animate-pulse">
                    {error}
                </p>
            )}
        </div>
    );
};