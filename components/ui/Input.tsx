import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  variant?: 'text' | 'email' | 'password' | 'number';
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, variant = 'text', className = '', ...props }, ref) => {
    const baseStyles = 'w-full bg-bg-tertiary border border-border rounded-sm px-4 py-3 text-text-primary placeholder:text-text-muted transition-all duration-fast ease-standard focus:border-accent focus:shadow-glow focus:outline-none';
    
    const errorStyles = error ? 'border-error focus:border-error focus:shadow-none' : '';

    const combinedClassName = `${baseStyles} ${errorStyles} ${className}`;

    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label className="text-sm font-body text-text-secondary">
            {label}
          </label>
        )}
        <input
          ref={ref}
          type={variant}
          className={combinedClassName}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${props.id}-error` : undefined}
          {...props}
        />
        {error && (
          <span id={`${props.id}-error`} className="text-sm text-error" role="alert" aria-live="polite">
            {error}
          </span>
        )}
     </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
