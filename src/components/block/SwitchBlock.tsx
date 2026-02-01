import "@styles/switchBlock.css";
import { useMemo, type ReactNode } from "react";

export type SwitchOption = {
  id: string;
  name: string;
  badge: string;
  title: string;
  subtitle: string;
};

const SwitchBlock = ({
  data,
  children,
  activeId,
  setActiveId,
}: {
  data: SwitchOption[];
  children?: ReactNode;
  activeId: string;
  setActiveId: (id: string) => void;
}) => {
  const activeOption = useMemo(
    () => data.find((opt) => opt.id === activeId),
    [activeId],
  );
  console.log("🚀 ~ SwitchBlock ~ activeOption:", activeOption)

  return (
    <div className="switch-container">
      <div className="toggle-wrapper">
        <div className="toggle" data-active={activeId}>
          {data.map((opt) => (
            <button
              key={opt.id}
              className={`toggle-btn ${activeId === opt.id ? "active" : ""}`}
              onClick={() => setActiveId(opt.id)}
            >
              <span className="toggle-text">{opt.name}</span>
            </button>
          ))}
          <span className="toggle-indicator" aria-hidden="true"></span>
        </div>
      </div>
      <div className="switch-container__content" key={activeId}>
        {activeOption && (
          <header className="switch-container__header">
            <span className="eyebrow">{activeOption.name}</span>
            <h2 className="switch-container__title">{activeOption.title}</h2>
            <p className="switch-container__subtitle">
              {activeOption.subtitle}
            </p>
          </header>
        )}
        {children}
      </div>
    </div>
  );
};
export default SwitchBlock;
