import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  iconOnly?: boolean;
};

export function Button({ children, variant = 'primary', size = 'md', iconOnly, className = '', ...props }: ButtonProps) {
  return (
    <button className={`button button-${variant} button-${size} ${iconOnly ? 'button-icon' : ''} ${className}`} {...props}>
      {children}
    </button>
  );
}
