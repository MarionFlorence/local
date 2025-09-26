import React from 'react';

export const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={`
        flex h-12 w-full rounded-lg border px-4 py-3 text-sm 
        placeholder:text-gray-500 
        focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
        disabled:cursor-not-allowed disabled:opacity-50
        transition-all duration-200
        ${className}
      `}
      ref={ref}
      {...props}
    />
  );
});

Input.displayName = "Input";