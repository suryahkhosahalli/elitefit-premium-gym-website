import React from 'react';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className = '', ...props }, ref) => {
    const baseStyles = 'w-full bg-bg-tertiary border border-border rounded-sm px-4 py-3 text-text-primary transition-all duration-fast ease-standard focus:border-accent focus:shadow-glow focus:outline-none appearance-none cursor-pointer';
    
    const errorStyles = error ? 'border-error focus:border-error focus:shadow-none' : '';

    const combinedClassName = `${baseStyles} ${errorStyles} ${className}`;

    return (
      <div className="flex flex-col gap-2 relative">
        {label && (
          <label className="text-sm font-body text-text-secondary">
            {label}
          </label>
        )}
        <select
          ref={ref}
          className={combinedClassName}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${props.id}-error` : undefined}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute right-4 top-[38px] pointer-events-none">
          <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        {error && (
          <span id={`${props.id}-error`} className="text-sm text-error" role="alert" aria-live="polite">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
