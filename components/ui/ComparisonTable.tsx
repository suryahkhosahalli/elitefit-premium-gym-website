import React from 'react';
import Button from './Button';
import Badge from './Badge';

export interface ComparisonTableProps {
  tiers: {
    name: string;
    price: string;
    period: string;
    features: string[];
    recommended?: boolean;
    cta: string;
  }[];
}

const ComparisonTable = React.forwardRef<HTMLTableElement, ComparisonTableProps>(
  ({ tiers }, ref) => {
    return (
      <div className="overflow-x-auto">
        <table ref={ref} className="w-full">
          <thead>
            <tr className="border-b border-border">
              {tiers.map((tier) => (
                <th
                  key={tier.name}
                  className={`py-6 px-4 text-left ${
                    tier.recommended ? 'bg-bg-tertiary border-2 border-accent' : 'bg-bg-secondary'
                  }`}
                >
                  <div className="font-display font-bold text-xl text-text-primary mb-2">
                    {tier.name}
                  </div>
                  <div className="font-display text-3xl font-bold text-accent mb-1">
                    {tier.price}
                  </div>
                  <div className="text-sm text-text-secondary">{tier.period}</div>
                  {tier.recommended && (
                    <Badge variant="status" className="mt-3">
                      Most Popular
                    </Badge>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tiers[0].features.map((_, featureIndex) => (
              <tr key={featureIndex} className="border-b border-border">
                {tiers.map((tier) => (
                  <td
                    key={`${tier.name}-${featureIndex}`}
                    className={`py-4 px-4 ${
                      tier.recommended ? 'bg-bg-tertiary' : 'bg-bg-secondary'
                    }`}
                  >
                    {tier.features[featureIndex] ? (
                      <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-text-primary">{tier.features[featureIndex]}</span>
                      </div>
                    ) : (
                      <span className="text-text-muted">—</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              {tiers.map((tier) => (
                <td
                  key={`${tier.name}-cta`}
                  className={`py-6 px-4 ${
                    tier.recommended ? 'bg-bg-tertiary' : 'bg-bg-secondary'
                  }`}
                >
                  <Button variant={tier.recommended ? 'primary' : 'secondary'} className="w-full">
                    {tier.cta}
                  </Button>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    );
  }
);

ComparisonTable.displayName = 'ComparisonTable';

export default ComparisonTable;
