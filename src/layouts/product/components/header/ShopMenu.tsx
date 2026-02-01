import { shopLinks } from "./resource";

import { IM8 } from "@/assets/svgs";
import MegaMenu from "./MegaMenu";
import SrcSetImage from "@/components/image/SrcSetImage";

export const ShopMenuDetail = ({ stagger }: { stagger?: number }) => {
  return (
    <ul className="mega-menu-list">
      <li>
        <div className="comparison-wrapper">
          <div className="comparison-content">
            <span className="comparison-button">
              IM8: The New Gold Standard
            </span>
            <div className="comparison-images-wrapper">
              <div className="comparison-image">
                <IM8 />
                <picture>
                  <source
                    srcSet="//im8health.com/cdn/shop/files/accelerated_btn_im8.webp?v=1752050274&amp;width=62"
                    type="image/png"
                  />
                  <img
                    src="//im8health.com/cdn/shop/files/accelerated_btn_im8.webp?v=1752050274&amp;width=62"
                    alt="Green Powders"
                  />
                </picture>
              </div>
              <span>VS.</span>
              <div className="comparison-image">
                <span className="comparison-product-name ">
                  Green
                  <br />
                  Powders
                </span>
                <picture>
                  <source
                    srcSet="//im8health.com/cdn/shop/files/accelerated_btn_greens.webp?v=1752050270&amp;width=62"
                    type="image/png"
                  />
                  <img
                    src="//im8health.com/cdn/shop/files/accelerated_btn_greens.webp?v=1752050270&amp;width=62"
                    alt="IM8"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </li>
      {shopLinks.map(({ href, src }, id) => (
        <li
          key={id}
          style={{ "--stagger": (stagger || 0.03) * (id + 1) + "s" } as any}
        >
          <a href={href} className="block">
            <SrcSetImage
              src={src}
              srcSet={[352, 600]}
              className="mega-menu-link-image box-border"
            />
          </a>
        </li>
      ))}
    </ul>
  );
};

const ShopMenu = () => {
  return (
    <MegaMenu>
      <MegaMenu.Anchor label="Shop" />
      <MegaMenu.Content className="mega-menu-content" label="Shop Menu">
        <div className="mega-menu-detail">
          <div className="mega-menu-inner-detail">
            <ShopMenuDetail />
          </div>
        </div>
      </MegaMenu.Content>
    </MegaMenu>
  );
};

export default ShopMenu;
