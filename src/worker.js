export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") {
        return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
      }

      const origin = request.headers.get("Origin");
      if (origin && origin !== url.origin) {
        return new Response("Forbidden", { status: 403 });
      }

      let form;
      try {
        if (Number(request.headers.get("Content-Length") || 0) > 20000) {
          return new Response("Message too large", { status: 413 });
        }
        form = await request.formData();
      } catch {
        return new Response("Invalid form data", { status: 400 });
      }

      // Honeypot: silently accept bots without forwarding their messages.
      if (String(form.get("botcheck") || "").trim()) {
        return redirect(url, "sent");
      }

      const name = String(form.get("name") || "").trim().slice(0, 120);
      const email = String(form.get("email") || "").trim().slice(0, 254);
      const subject = String(form.get("subject") || "Website message").trim().slice(0, 120);
      const message = String(form.get("message") || "").trim().slice(0, 5000);

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 3) {
        return redirect(url, "error");
      }
      if (!env.WEB3FORMS_ACCESS_KEY || env.WEB3FORMS_ACCESS_KEY.startsWith("REPLACE_")) {
        return redirect(url, "not-configured");
      }

      const payload = {
        access_key: env.WEB3FORMS_ACCESS_KEY,
        from_name: url.pathname.startsWith("/es/") ? "Sitio web Paintcoder" : "Paintcoder website",
        subject: "[Paintcoder] " + subject,
        name,
        email,
        message,
        botcheck: ""
      };

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
        const result = await response.json();
        return redirect(url, response.ok && result.success ? "sent" : "error");
      } catch {
        return redirect(url, "error");
      }
    }

    return env.ASSETS.fetch(request);
  }
};

function redirect(requestUrl, status) {
  const path = requestUrl.pathname.startsWith("/es/") ? "/es/" : "/";
  return Response.redirect(new URL(path + "?contact=" + status + "#contact", requestUrl.origin), 303);
}
