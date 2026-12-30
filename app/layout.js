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
  title: "Karim Ezz — Branding Design & Art Director",
  description:
    "Karim Ezz is an art director and brand identity specialist working across branding, visual identity systems and social media creatives.",
  robots: { index: false, follow: false },
  // Stamped by the Pages build so the dashboard can confirm a publish landed.
  other: { "build-sha": process.env.GITHUB_SHA || "local" },
};

// Set before the overlay is parsed so a repeat visit in the same tab never sees it.
const seenScript = `try{if(sessionStorage.getItem('karim_splash_dismissed_v1')){document.documentElement.classList.add('splash-seen')}var l=new URLSearchParams(location.search).get('lang')||localStorage.getItem('karim-site-language')||'en';if(l!=='ar')l='en';document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';document.documentElement.classList.add('language-pending')}catch(e){}`;

// The site's current entrance remains in place. This guard gives the loader
// a firm fallback deadline so a missed load event cannot leave it covering content.
const splashMarkup = `
<div id="splashScreen" role="presentation" aria-hidden="true">
  <div class="splash-content">
    <div class="splash-logo-wrap">
      <div class="splash-box"><img src="${basePath}/logo-mark.png" alt="" /></div>
      <div class="splash-text">
        <strong>KARIM EZZ</strong>
        <span>BRANDING DESIGN &amp; ART DIRECTOR</span>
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
        <script dangerouslySetInnerHTML={{ __html: `(()=>{let done=false;const dismiss=()=>{if(done)return;done=true;const s=document.getElementById('splashScreen');if(!s)return;try{sessionStorage.setItem('karim_splash_dismissed_v1','1')}catch(e){}s.classList.add('splash-exit');setTimeout(()=>s.remove(),950)};let seen=false;try{seen=!!sessionStorage.getItem('karim_splash_dismissed_v1')}catch(e){}setTimeout(dismiss,seen?100:1400);window.addEventListener('load',()=>setTimeout(dismiss,seen?50:1300),{once:true});})();` }} />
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
