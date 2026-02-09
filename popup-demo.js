  (function (d, t) {
    var v = d.createElement(t),
      s = d.getElementsByTagName(t)[0];
    v.onload = function () {
      window.voiceflow.chat
        .load({
          verify: { projectID: "6989a1e75417b2a1f023b320" },
          url: "https://general-runtime.voiceflow.com",
          versionID: "production",
          voice: {
            url: "https://runtime-api.voiceflow.com",
          },
          assistant: {
              persistence: 'localStorage',
              title: "Popup Demo",
              description: "Popup demo for Upseller",
              stylesheet: 'https://embed.upseller.cloud/plugin-v5/clients/popup-demo-styles.css'
          }
        })
        .then(function () {

          // General message
          setTimeout(function () {
            if (typeof window.openUpsellerProactive === "function") {
              window.openUpsellerProactive({
                type: "up_custom_simple",
                excludes: ['/asukas', '/hakija'],
                payload: { 
                  message: `Hei! Olen Auli TVT asuntojen tekoälyavustaja.
Autan asumiseen ja asunnon hakemiseen liittyvissä kysymyksissä.`,
                buttons: [
                  { text: 'Haen vuokra-asuntoa', name: 'new_customer' },
                  { text: 'Olen asukas', name: 'existing_customer' }
                ]}
              });
            }
          }, 500);

          // Asukas message
                    setTimeout(function () {
            if (typeof window.openUpsellerProactive === "function") {
              window.openUpsellerProactive({
                type: "up_custom_simple",
                includes: "/asukas",
                payload: {
                  message: `Hei TVT:n asukas! Tarvitsetko vastauksia vuokra-asumisen asioissa?
Olen Auli TVT:n tekoälyavustaja ja autan sinua 24/7.`,
                  buttons: [{ text: "Avaa keskustelu", name: "open_chat_existing_client" }],
                },
              });
            }
          }, 500);

          // Hakija message
                    // Asukas message
                    setTimeout(function () {
            if (typeof window.openUpsellerProactive === "function") {
              window.openUpsellerProactive({
                type: "up_custom_simple",
                includes: "/hakija",
                payload: {
                  message: `Hei! Onko sinulla kysymyksiä asunnon hakemiseen tai hakemuksen päivittämiseen liittyen?
Olen Auli TVT:n tekoälyavustaja ja vastaan kysymyksiisi 24/7.`,
                  buttons: [{ text: "Avaa keskustelu", name: "open_chat_new_client" }],
                },
              });
            }
          }, 500);

        });
    };
    v.src = "https://cdn.voiceflow.com/widget-next/bundle.mjs";
    v.type = "text/javascript";
    s.parentNode.insertBefore(v, s);
  })(document, "script");