import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'magnetic' | 'icon' | 'cta' | 'nav';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', isLoading = false, disabled = false, className = '', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-display font-medium transition-all duration-base ease-out-expo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-40 disabled:cursor-not-allowed rounded-lg';
    
    const variantStyles = {
      primary: 'bg-accent text-bg-primary hover:bg-accent-secondary hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0',
      secondary: 'bg-transparent border-2 border-accent text-accent hover:bg-accent/10 hover:border-accent-secondary hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0',
      ghost: 'bg-transparent text-text-primary hover:text-accent hover:bg-bg-glass',
      outline: 'bg-transparent border border-border text-text-primary hover:border-accent hover:text-accent hover:bg-bg-glass',
      magnetic: 'bg-accent text-bg-primary hover:bg-accent-secondary hover:shadow-glow cursor-magnetic hover:-translate-y-0.5',
      icon: 'w-11 h-11 min-w-[44px] min-h-[44px] bg-bg-glass border border-border-subtle text-text-primary hover:bg-bg-glass-hover hover:border-accent/30',
      cta: 'bg-accent text-bg-primary hover:bg-accent-secondary hover:shadow-glow text-lg px-8 py-4 hover:-translate-y-0.5 active:translate-y-0',
      nav: 'bg-accent text-bg-primary hover:bg-accent-secondary hover:shadow-glow px-6 py-2.5 text-sm rounded-full hover:-translate-y-0.5',
    };

    const sizeStyles = {
      sm: 'px-5 py-2.5 text-sm',
      md: 'px-7 py-3 text-base',
      lg: 'px-9 py-4 text-lg',
    };

    const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

    return (
      <button
        ref={ref}
        className={combinedClassName}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
