import React from 'react';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, className = '', ...props }, ref) => {
    const baseStyles = 'w-5 h-5 bg-bg-tertiary border border-border rounded-sm transition-all duration-fast ease-standard focus:border-accent focus:shadow-glow focus:outline-none appearance-none cursor-pointer checked:bg-accent checked:border-accent';
    
    const errorStyles = error ? 'border-error focus:border-error focus:shadow-none' : '';

    const combinedClassName = `${baseStyles} ${errorStyles} ${className}`;

    return (
      <div className="flex items-center gap-3">
        <div className="relative">
          <input
            ref={ref}
            type="checkbox"
            className={combinedClassName}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? `${props.id}-error` : undefined}
            {...props}
          />
          <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-bg-primary pointer-events-none opacity-0 checked:opacity-100 transition-opacity duration-fast" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        {label && (
          <label className="text-sm font-body text-text-secondary cursor-pointer" htmlFor={props.id}>
            {label}
          </label>
        )}
        {error && (
          <span id={`${props.id}-error`} className="text-sm text-error" role="alert" aria-live="polite">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
