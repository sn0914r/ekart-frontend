import { useState } from "react";
import { createPortal } from "react-dom";

function createWrapperAndAppendToBody(wrapperId) {
  const wrapperElement = document.createElement("div");
  wrapperElement.setAttribute("id", wrapperId);
  document.body.appendChild(wrapperElement);
  return wrapperElement;
}

const Portal = ({ children, wrapperId = "portal-wrapper" }) => {
  const [wrapperElement] = useState(() => {
    if (typeof document === "undefined") return null;
    let element = document.getElementById(wrapperId);
    if (!element) {
      element = createWrapperAndAppendToBody(wrapperId);
    }
    return element;
  });

  if (!wrapperElement) return null;

  return createPortal(children, wrapperElement);
};

export default Portal;
