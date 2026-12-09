import { ViewTransition } from 'react';

/**
 * Wraps a page's content so route changes animate. Links tagged 'nav-forward'
 * (opening a case study) slide in from the right, 'nav-back' from the left;
 * anything else (header links, browser back) is a quick crossfade.
 * Lives in each page, not the layout: layouts persist, so enter/exit never fire there.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const types = { 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'page' };
  return (
    <ViewTransition enter={types} exit={types} default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
