import { discoverLink } from "./resource";
import MegaMenu from "./MegaMenu";

const DiscorverMenu = () => {
  return (
    <li className="single-menu">
      <MegaMenu>
        <MegaMenu.Anchor label="Discover" />
        <MegaMenu.Content className="submenu bg-white">
          <ul>
            {discoverLink.map(({ href, label }, id) => (
              <li
                key={id}
                style={
                  {
                    "--stagger": id * 0.03 + "s",
                  } as any
                }
              >
                <a href={href} className="mega-menu-link box-content">
                  <div className="">{label}</div>
                </a>
              </li>
            ))}
          </ul>
        </MegaMenu.Content>
      </MegaMenu>
    </li>
  );
};

export default DiscorverMenu;
