"use client";

import Script from "next/script";

export default function GTM() {
    const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

    return (
        <>
            {/* Patch native form.submit() to use requestSubmit() instead.
                GTM's built-in "Form Submission" auto-event trigger calls
                form.submit() after tracking, which bypasses the submit
                event entirely. React 19's <form action={fn}> (Server
                Actions) relies on that event, so it throws "A React form
                was unexpectedly submitted" when GTM calls submit() directly.
                requestSubmit() fires a real, cancelable submit event so
                React's action handling keeps working correctly. */}
            <Script
                id="patch-form-submit"
                strategy="beforeInteractive"
                dangerouslySetInnerHTML={{
                    __html: `
            (function () {
              if (typeof HTMLFormElement === 'undefined') return;
              var nativeSubmit = HTMLFormElement.prototype.submit;
              HTMLFormElement.prototype.submit = function () {
                if (this.requestSubmit) {
                  this.requestSubmit();
                } else {
                  nativeSubmit.call(this);
                }
              };
            })();
          `,
                }}
            />

            <Script
                id="gtm-script"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];
            w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
            var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
            j.async=true;
            j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');
          `,
                }}
            />

            <noscript>
                <iframe
                    src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                    height="0"
                    width="0"
                    style={{display: "none", visibility: "hidden"}}
                />
            </noscript>
        </>
    );
}