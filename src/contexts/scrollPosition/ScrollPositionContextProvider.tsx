import { type ReactNode, useState, useEffect } from "react";
import {
  type ScrollPosition,
  ScrollPositionProvider,
} from "./scrollPositionContext";

const ScrollDirectionContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [position, setPosition] = useState<ScrollPosition>("top");

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const clientHeight = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;

      // TOP
      if (scrollTop === 0) {
        setPosition("top");
        return;
      }

      // BOTTOM
      if (scrollTop + clientHeight >= scrollHeight - 1) {
        setPosition("bottom");
        return;
      }

      // CENTER
      setPosition("center");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // chạy lần đầu để set state đúng
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <ScrollPositionProvider value={{ position }}>
      <div data-scrollpos={position} className="scroll-position">{children}</div>
    </ScrollPositionProvider>
  );
};
export default ScrollDirectionContextProvider;
