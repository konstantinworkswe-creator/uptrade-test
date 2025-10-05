import { createPortal } from 'react-dom';
import { type ReactNode } from 'react';

interface PortalProps {
  children: ReactNode;
  container?: Element | DocumentFragment;
}

export const Portal = ({ children, container }: PortalProps) => {
  return createPortal(children, container || document.body);
};
