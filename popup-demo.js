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
        })
        .then(function () {
          // Trigger a simple proactive text card after the widget is ready
          setTimeout(function () {
            if (typeof window.openUpsellerProactive === "function") {
              window.openUpsellerProactive({
                type: "text",
                includes: '/info/',
                payload: { message: "Hello! This is a proactive message." },
              });
            }
          }, 500);
        });
    };
    v.src = "https://cdn.voiceflow.com/widget-next/bundle.mjs";
    v.type = "text/javascript";
    s.parentNode.insertBefore(v, s);
  })(document, "script");
