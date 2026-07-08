export default function Logo({ className = "w-6 h-6", color = "currentColor" }: { className?: string, color?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M50 5 L15 80 L50 95 L85 80 Z" 
        stroke={color} 
        strokeWidth="3" 
        strokeLinejoin="round" 
      />
      <path 
        d="M50 5 L50 95" 
        stroke={color} 
        strokeWidth="3" 
      />
      <path 
        d="M15 80 L85 80" 
        stroke={color} 
        strokeWidth="3" 
        strokeLinejoin="round" 
      />
    </svg>
  );
}
