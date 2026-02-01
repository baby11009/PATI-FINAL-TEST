import type { ReactNode } from "react";
import { createPortal } from "react-dom";

const body = document.querySelector("#modal") || document.body;

const Modal = ({ children }: { children?: ReactNode }) => {
  return createPortal(
    <div className="fixed inset-0 z-900">{children}</div>,
    body,
  );
};
export default Modal;
