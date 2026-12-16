(() => {
  const roots = document.querySelectorAll("[data-long-term-goal]");
  if (!roots.length) return;

  const locale = (document.documentElement.lang || "en").toLowerCase().startsWith("es") ? "es" : "en";
  const format = (value) => new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(value);

  fetch("/data/long-term-goal.json", { cache: "no-store" })
    .then((response) => {
      if (!response.ok) throw new Error("Goal data unavailable");
      return response.json();
    })
    .then((data) => {
      const target = Number(data.target);
      const total = data.verifiedTotal;

      if (!Number.isFinite(target) || target <= 0) throw new Error("Invalid target");

      roots.forEach((root) => {
        const status = root.querySelector("[data-goal-status]");
        const amount = root.querySelector("[data-goal-total]");
        const meter = root.querySelector("[data-goal-meter]");

        if (typeof total !== "number" || !Number.isFinite(total) || total < 0) {
          if (status) status.textContent = locale === "es"
            ? "Todavía no hay un total acumulado verificado publicado."
            : "No verified running total has been published yet.";
          return;
        }

        if (amount) {
          amount.textContent = `${format(total)} / ${format(target)} USDT`;
          amount.hidden = false;
        }
        if (meter) {
          meter.max = target;
          meter.value = Math.min(total, target);
          meter.hidden = false;
        }
        if (status) {
          const date = typeof data.updatedAt === "string" && data.updatedAt
            ? new Date(data.updatedAt)
            : null;
          const validDate = date && !Number.isNaN(date.getTime());
          status.textContent = validDate
            ? (locale === "es" ? `Última actualización verificada: ${date.toLocaleDateString("es")}` : `Last verified update: ${date.toLocaleDateString("en")}`)
            : (locale === "es" ? "Total acumulado verificado." : "Verified running total.");
        }
      });
    })
    .catch(() => {
      roots.forEach((root) => {
        const status = root.querySelector("[data-goal-status]");
        if (status) status.textContent = locale === "es"
          ? "El progreso no está disponible temporalmente; no se asume ninguna cantidad."
          : "Progress is temporarily unavailable; no amount is assumed.";
      });
    });
})();