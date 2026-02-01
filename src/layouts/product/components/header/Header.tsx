import "@styles/header.css";
import { CartIcon, UserIcon } from "@/assets/svgs";
import HeaderLink from "../HeaderLink";
import MobileMenu from "./MobileMenu";
import ShopMenu from "./ShopMenu";
import { leftLinks, rightLinks } from "./resource";
import DiscorverMenu from "./DiscoverMenu";

const Header = () => {
  return (
    <header className="page-width header">
      <MobileMenu />
      <nav className="header-left">
        <ul className="list-menu flex">
          <li>
            <ShopMenu />
          </li>
          {leftLinks.map((link, id) => (
            <li key={id}>
              <HeaderLink {...link} />
            </li>
          ))}
        </ul>
      </nav>
      <a href="#" className="header-link link-text">
        <img
          src="//im8health.com/cdn/shop/files/Header-Logo-New.svg?v=1729066833&amp;width=600"
          alt="IM8 Health"
          srcSet="//im8health.com/cdn/shop/files/Header-Logo-New.svg?v=1729066833&amp;width=95 95w, //im8health.com/cdn/shop/files/Header-Logo-New.svg?v=1729066833&amp;width=143 143w, //im8health.com/cdn/shop/files/Header-Logo-New.svg?v=1729066833&amp;width=190 190w"
          width="95"
          height="24.562737642585553"
          loading="eager"
          className="header-logo"
          sizes="(min-width: 750px) 95px, 50vw"
        />
      </a>
      <div className="header-right">
        <nav className="flex">
          <ul className="list-menu flex">
            {rightLinks.map((link, id) => (
              <li key={id}>
                <HeaderLink {...link} />
              </li>
            ))}
            <DiscorverMenu />
          </ul>
        </nav>
        <div className="flex shrink-0 gap-3 pl-1.75">
          <a href="#login" className="header-icon block">
            <UserIcon />
          </a>
          <button className="header-icon">
            <CartIcon />
          </button>
        </div>
      </div>
    </header>
  );
};
export default Header;
