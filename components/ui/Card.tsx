import React from 'react';

export interface CardProps {
  variant?: 'program' | 'trainer' | 'pricing' | 'testimonial' | 'stat' | 'location';
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'program', className = '', children, onClick, ...props }, ref) => {
    const baseStyles = 'bg-bg-glass backdrop-blur-md rounded-xl border border-border-subtle shadow-glass transition-all duration-base ease-out-expo hover:shadow-lg hover:-translate-y-1 hover:border-border';
    
    const variantStyles = {
      program: 'overflow-hidden group cursor-pointer hover:bg-bg-glass-hover',
      trainer: 'overflow-hidden group cursor-pointer hover:bg-bg-glass-hover',
      pricing: 'relative border border-border hover:border-accent/30',
      testimonial: 'bg-bg-secondary border border-border-subtle',
      stat: 'bg-bg-secondary border border-border-subtle text-center',
      location: 'overflow-hidden hover:bg-bg-glass-hover',
    };

    const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${className} ${onClick ? 'cursor-pointer' : ''}`;

    return (
      <div
        ref={ref}
        className={combinedClassName}
        onClick={onClick}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export default Card;
