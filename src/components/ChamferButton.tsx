import Link from 'next/link';
import { ArrowRight, ExternalLink, Send } from 'lucide-react';
import React from 'react';

interface ChamferButtonProps {
  href?: string;
  external?: boolean;
  secondary?: boolean;
  icon?: 'arrow' | 'external' | 'send' | 'none';
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  children: React.ReactNode;
}

export function ChamferButton({
  href,
  external = false,
  secondary = false,
  icon = 'arrow',
  onClick,
  type = 'button',
  disabled = false,
  children,
}: ChamferButtonProps) {
  const iconEl =
    icon === 'arrow' ? (
      <ArrowRight size={18} className="btn-arrow" />
    ) : icon === 'external' ? (
      <ExternalLink size={17} className="btn-arrow" />
    ) : icon === 'send' ? (
      <Send size={17} />
    ) : null;

  const content = (
    <>
      {icon === 'send' && iconEl}
      <span>{children}</span>
      {icon !== 'send' && iconEl}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="chamfer-btn"
          data-secondary={secondary ? 'true' : undefined}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className="chamfer-btn"
        data-secondary={secondary ? 'true' : undefined}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="chamfer-btn"
      data-secondary={secondary ? 'true' : undefined}
    >
      {content}
    </button>
  );
}
