import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  maxLength?: number;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, maxLength, className = '', ...props }, ref) => {
    const baseStyles = 'w-full bg-bg-tertiary border border-border rounded-sm px-4 py-3 text-text-primary placeholder:text-text-muted transition-all duration-fast ease-standard focus:border-accent focus:shadow-glow focus:outline-none resize-y min-h-[120px]';
    
    const errorStyles = error ? 'border-error focus:border-error focus:shadow-none' : '';

    const combinedClassName = `${baseStyles} ${errorStyles} ${className}`;

    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label className="text-sm font-body text-text-secondary">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={combinedClassName}
          maxLength={maxLength}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${props.id}-error` : undefined}
          {...props}
        />
        {error && (
          <span id={`${props.id}-error`} className="text-sm text-error" role="alert" aria-live="polite">
            {error}
          </span>
        )}
        {maxLength && (
          <span className="text-xs text-text-muted text-right">
            {props.value?.toString().length || 0} / {maxLength}
          </span>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;
