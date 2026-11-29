import { forwardRef } from 'react';
import { cx } from '../../utils/cx';
import './Button.css';

const Button = forwardRef(function Button(
  {
    children,
    as,
    href,
    target,
    rel,
    onClick,
    type = 'button',
    variant = 'primary',
    size = 'medium',
    iconLeft: IconLeft,
    iconRight: IconRight,
    loading = false,
    disabled = false,
    fullWidth = false,
    className = '',
    ...props
  },
  ref,
) {
  const isLink = Boolean(href);
  const Component = as ?? (isLink ? 'a' : 'button');
  const isExternal = /^https?:\/\//i.test(href ?? '');
  const computedRel = rel ?? (isExternal && target === '_blank' ? 'noopener noreferrer' : undefined);

  const elementProps = isLink
    ? { href, target, rel: computedRel }
    : {
        type,
        disabled: disabled || loading,
        'aria-busy': loading || undefined,
      };

  return (
    <Component
      ref={ref}
      className={cx(
        'btn',
        `btn--${variant}`,
        `btn--${size}`,
        fullWidth && 'btn--full',
        className,
      )}
      onClick={onClick}
      {...elementProps}
      {...props}
    >
      {loading ? (
        <span className="btn__label">Carregando...</span>
      ) : (
        <>
          {IconLeft && <IconLeft size={18} aria-hidden="true" />}
          <span className="btn__label">{children}</span>
          {IconRight && <IconRight size={18} aria-hidden="true" />}
        </>
      )}
    </Component>
  );
});

export default Button;
