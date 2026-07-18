import React from 'react';

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
}

const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ label, error, className = '', ...props }, ref) => {
    const baseStyles = 'w-5 h-5 bg-bg-tertiary border border-border rounded-full transition-all duration-fast ease-standard focus:border-accent focus:shadow-glow focus:outline-none appearance-none cursor-pointer checked:border-accent checked:bg-accent';
    
    const errorStyles = error ? 'border-error focus:border-error focus:shadow-none' : '';

    const combinedClassName = `${baseStyles} ${errorStyles} ${className}`;

    return (
      <div className="flex items-center gap-3">
        <div className="relative">
          <input
            ref={ref}
            type="radio"
            className={combinedClassName}
            aria-describedby={error ? `${props.id}-error` : undefined}
            {...props}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-bg-primary rounded-full pointer-events-none opacity-0 checked:opacity-100 transition-opacity duration-fast" />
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

Radio.displayName = 'Radio';

export default Radio;
