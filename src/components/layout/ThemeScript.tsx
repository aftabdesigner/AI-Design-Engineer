import Script from 'next/script';

/**
 * Runs before first paint, so nothing flashes.
 * 1. Theme: saved choice → system preference → light.
 * 2. Loading screen: on the first page of a visit only, never with reduced motion.
 *    A 6s fallback clears it even if the app's JavaScript never runs.
 * next/script (not a raw <script>) because React won't run scripts it renders.
 */
const script = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t}catch(e){}try{if(!sessionStorage.getItem('aa-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.dataset.loading='1';setTimeout(function(){delete d.dataset.loading},6000)}}catch(e){}})()`;

export function ThemeScript() {
  return (
    <Script id="theme" strategy="beforeInteractive">
      {script}
    </Script>
  );
}
