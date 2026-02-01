import { useState, type ReactNode } from "react";
import { ChevronDown } from "@/assets/svgs";

const MegaMenuAnchor = ({ label }: { label: string }) => {
  return (
    <button className="header-menu-item list-menu-item link-text">
      <span>{label}</span>
      <div className="mega-menu-caret">
        <ChevronDown />
      </div>
    </button>
  );
};

const MegaMenuContent = ({
  children,
  label,
  className="",
}: {
  children: ReactNode;
  label?: string;
  className?: string;
}) => {
  return (
    <div aria-label={label} className={className + " z-900"}>
      {children}
    </div>
  );
};

const MegaMenu = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      data-menu={isOpen ? "open" : "close"}
      // data-menu={"open"}
      className="mega-menu"
      onMouseEnter={() => {
        setIsOpen(true);
      }}
      onMouseLeave={() => {
        setIsOpen(false);
      }}
    >
      {children}
    </div>
  );
};

MegaMenu.Anchor = MegaMenuAnchor;

MegaMenu.Content = MegaMenuContent;

export default MegaMenu;
