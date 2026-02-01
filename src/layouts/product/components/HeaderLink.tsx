import type { ReactNode } from "react";

type HeaderLinkProps = {
  className?: string;
  label: string;
  href?: string;
  children?: ReactNode;
};

const HeaderLink = ({ className, label, href, children }: HeaderLinkProps) => {
  return (
    <a
      href={href}
      className={`header-menu-item list-menu-item link-text ${className}`}
    >
      <span>{label}</span>
      {children}
    </a>
  );
};
export default HeaderLink;
