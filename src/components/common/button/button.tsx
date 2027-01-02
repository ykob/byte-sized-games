import type { ComponentPropsWithoutRef, ElementType, PropsWithChildren, ReactNode } from 'react';
import { cn } from '~/utils';
import { type ButtonType, styles } from './styles';

type BaseButtonProps = {
  buttonType?: ButtonType;
  circle?: boolean;
};

type ButtonProps<C extends ElementType> = BaseButtonProps &
  PropsWithChildren<{
    as?: C;
    className?: string;
  }> &
  Omit<
    ComponentPropsWithoutRef<C>,
    keyof (BaseButtonProps & { as?: C; children?: ReactNode; className?: string })
  >;

export const Button = <C extends ElementType = 'button'>({
  as,
  buttonType = 'primary',
  children,
  className,
  circle = false,
  ...props
}: ButtonProps<C>) => {
  const Component = as || 'button';
  const defaultProps = Component === 'button' ? { type: 'button' as const } : {};

  return (
    <Component
      {...defaultProps}
      className={cn(
        styles.container({
          buttonType,
          circle,
        }),
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};
