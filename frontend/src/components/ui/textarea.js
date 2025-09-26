import React from 'react';

export const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea
      className={`
        flex min-h-[80px] w-full rounded-lg border px-4 py-3 text-sm 
        placeholder:text-gray-500 
        focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
        disabled:cursor-not-allowed disabled:opacity-50
        resize-vertical
        transition-all duration-200
        ${className}
      `}
      ref={ref}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";