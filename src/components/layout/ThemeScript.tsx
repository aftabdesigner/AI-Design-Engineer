import Script from 'next/script';

/**
 * Runs before hydration so the page never flashes the wrong theme.
 * Order: saved choice → system preference → light.
 * next/script (not a raw <script>) because React won't run scripts it renders.
 */
const script = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`;

export function ThemeScript() {
  return (
    <Script id="theme" strategy="beforeInteractive">
      {script}
    </Script>
  );
}
