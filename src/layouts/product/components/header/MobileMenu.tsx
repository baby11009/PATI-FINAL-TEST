import { mobileLinks, type HeaderLink } from "./resource";
import { Burger, Close } from "@/assets/svgs";
import { useModal } from "@/hooks/useModal";
import { ShopMenuDetail } from "./ShopMenu";

const MobileLinkCard = ({ data }: { data: HeaderLink }) => {
  return (
    <a href={data.href} className="link mega-menu-link font-bold">
      <div className="mega-menu__link-text">{data.label}</div>
    </a>
  );
};

const MobileMenu = () => {
  const { isOpen, toggle, close } = useModal(false);

  return (
    <div className="header-drawer" data-open={isOpen}>
      <button className="header-icon" onClick={toggle}>
        {isOpen ? <Close /> : <Burger />}
      </button>
      <div className="menu-drawer-wrapper">
        <div className="menu-drawer-bg" onClick={close}></div>
        <div className="menu-drawer">
          <div className="menu-drawer__navigation">
            <ShopMenuDetail stagger={0.1} />
            <ul>
              {mobileLinks.map((link, id) => (
                <li key={id}>
                  <MobileLinkCard data={link} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
export default MobileMenu;
