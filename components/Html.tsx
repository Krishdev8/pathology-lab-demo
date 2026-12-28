import type { ReactNode, CSSProperties } from "react";
import { lab, type Lang } from "@/lab.config";
import "@/app/globals.css";
import { jakarta, mukta } from "@/app/fonts";

export function Html({ lang, children }: { lang: Lang; children: ReactNode }) {
  const vars = { "--brand": lab.colors.brand, "--brand-dark": lab.colors.brandDark, "--action": lab.colors.action, "--navy": lab.colors.navy } as CSSProperties;
  return (
    <html lang={lang} style={vars} className={`${jakarta.variable} ${mukta.variable}`}>
      <body>
        {children}
        <script
          // remember the language the visitor last viewed, for the root URL
          dangerouslySetInnerHTML={{ __html: `try{localStorage.setItem("lang",${JSON.stringify(lang)})}catch(e){}` }}
        />
      </body>
    </html>
  );
}
