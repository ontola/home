import { AppProps } from 'next/app';
import Script from 'next/script';
import { appWithTranslation } from 'next-i18next/pages';
import '../styles/globals.css';

const MyApp = ({ Component, pageProps }: AppProps) => {
  return (
    <>
      {/* Umami, cookieless, self-hosted by Ontola (stats.ontola.io) */}
      <Script
        defer
        src="https://stats.ontola.io/script.js"
        data-website-id="ab2e725b-5351-4f93-8aa8-417344a37d3c"
        strategy="afterInteractive"
      />
      <Script
        id="google-tag-manager"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
          window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'AW-940871433');
            `,
        }}
      />
      <Script
        async
        src="https://www.googletagmanager.com/gtag/js?id=AW-940871433"
      />
      <Component {...pageProps} />
    </>
  );
};

export default appWithTranslation(MyApp);
