interface CheckIconProps {
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

export function CheckIcon({ size = "md", className = "" }: CheckIconProps) {
  const sizeMap = {
    xs: "w-3 h-3",
    sm: "w-4 h-4", 
    md: "w-5 h-5",
    lg: "w-6 h-6"
  };

  return (
    <svg 
      className={`${sizeMap[size]} ${className}`} 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth={2} 
        d="M5 13l4 4L19 7" 
      />
    </svg>
  );
}