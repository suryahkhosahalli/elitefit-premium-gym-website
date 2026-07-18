import React from 'react';

export interface BadgeProps {
  variant?: 'category' | 'status';
  children: React.ReactNode;
  className?: string;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'category', children, className = '', ...props }, ref) => {
    const baseStyles = 'inline-flex items-center px-3 py-1 text-sm font-body';
    
    const variantStyles = {
      category: 'bg-bg-tertiary text-text-secondary rounded-full border border-border',
      status: 'bg-accent text-bg-primary rounded-full font-medium',
    };

    const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${className}`;

    return (
      <span ref={ref} className={combinedClassName} {...props}>
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export default Badge;
