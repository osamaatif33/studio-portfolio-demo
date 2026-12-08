import localFont from "next/font/local";
import "./globals.css";
import "./language.css";
import { basePath } from "@/lib/site";
import Cursor from "@/components/Cursor";
import { LanguageProvider } from "@/components/LanguageProvider";

const poppins = localFont({
  src: [
    { path: "../assets/fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "../assets/fonts/poppins-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "Karim Ezz — Graphic Designer & Art Director",
  description:
    "Karim Ezz is a graphic designer and brand identity specialist working across branding, visual identity design and social media creatives.",
  robots: { index: false, follow: false },
};

// Set before the overlay is parsed so a repeat visit in the same tab never sees it.
const seenScript = `try{if(sessionStorage.getItem('karim_splash_dismissed_v1')){document.documentElement.classList.add('splash-seen')}var l=new URLSearchParams(location.search).get('lang')||localStorage.getItem('karim-site-language')||'en';if(l!=='ar')l='en';document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';document.documentElement.classList.add('language-pending')}catch(e){}`;

// Splash overlay is emitted in the static HTML with its own controller, so the
// motion starts on first paint instead of after hydration. Content below it is
// already in the document: the overlay never gates the markup.
const splashMarkup = `
<div id="splashScreen" role="presentation" aria-hidden="true">
  <div class="splash-content">
    <div class="splash-logo-wrap">
      <div class="splash-box"><img src="${basePath}/logo-mark.png" alt="" /></div>
      <div class="splash-text">
        <strong>KARIM EZZ</strong>
        <span>KM DESIGN &middot; GRAPHIC DESIGN</span>
      </div>
    </div>
  </div>
</div>
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: seenScript }} />
        <div dangerouslySetInnerHTML={{ __html: splashMarkup }} />
        <script dangerouslySetInnerHTML={{ __html: `(()=>{const dismiss=()=>{const s=document.getElementById('splashScreen');if(!s)return;try{sessionStorage.setItem('karim_splash_dismissed_v1','1')}catch(e){}s.classList.add('splash-exit');setTimeout(()=>s.remove(),950)};let seen=false;try{seen=!!sessionStorage.getItem('karim_splash_dismissed_v1')}catch(e){}setTimeout(dismiss,seen?100:1400);if(document.readyState==='complete')setTimeout(dismiss,seen?50:1300);else window.addEventListener('load',()=>setTimeout(dismiss,seen?50:1300),{once:true});})();` }} />
        <LanguageProvider>
          <Cursor />
          {children}
        </LanguageProvider>
        <noscript>
          <style>{`#splashScreen{display:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
