import type { ComponentPropsWithoutRef, ElementType, PropsWithChildren, ReactNode } from 'react';
import { cn } from '~/utils';
import { Icon } from '../icon';
import { type ButtonType, styles } from './styles';

type BaseIconButtonProps = {
  buttonType?: ButtonType;
  circle?: boolean;
  iconPath: string;
};

type IconButtonProps<C extends ElementType> = BaseIconButtonProps &
  PropsWithChildren<{
    as?: C;
    className?: string;
  }> &
  Omit<
    ComponentPropsWithoutRef<C>,
    keyof (BaseIconButtonProps & { as?: C; children?: ReactNode; className?: string })
  >;

export const IconButton = <C extends ElementType = 'button'>({
  as,
  buttonType = 'primary',
  children,
  className,
  circle = false,
  iconPath,
  ...props
}: IconButtonProps<C>) => {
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
      <Icon path={iconPath} size={1.5} />
      {children}
    </Component>
  );
};
