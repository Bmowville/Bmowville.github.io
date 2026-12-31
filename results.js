"use strict";
const months = [
  { month: "2026-01", mean_probability: 0.16272, prevalence: 0.192583 },
  { month: "2026-02", mean_probability: 0.160536, prevalence: 0.180722 },
  { month: "2026-03", mean_probability: 0.164481, prevalence: 0.197077 },
  { month: "2026-04", mean_probability: 0.212293, prevalence: 0.241803 },
  { month: "2026-05", mean_probability: 0.160668, prevalence: 0.177192 },
  { month: "2026-06", mean_probability: 0.17895, prevalence: 0.180614 },
];
const $ = (s) => document.querySelector(s);
const elem = (t, txt) => {
  let e = document.createElement(t);
  if (txt != null) e.textContent = txt;
  return e;
};
const fmt = (x) => (x * 100).toFixed(2) + "%";
months.forEach((m, i) => {
  let bars = elem("div");
  for (let val of [m.mean_probability, m.prevalence]) {
    let line = elem("i");
    line.style.width = val * 400 + "%";
    bars.append(line);
  }
  $("#chart").append(
    elem("span", ["Jan", "Feb", "Mar", "Apr", "May", "Jun"][i]),
    bars,
    elem("span", fmt(m.mean_probability)),
    elem("span", fmt(m.prevalence)),
  );
});
$(".plot .toggle").hidden = false;
function press(btn) {
  [...btn.parentElement.children].forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
}
document.querySelectorAll("[data-chart]").forEach(
  (b) =>
    (b.onclick = () => {
      press(b);
      $("#ranking").hidden = b.dataset.chart != "ranking";
      $("#monthly").hidden = !$("#ranking").hidden;
    }),
);

async function loadProblems() {
  const response = await fetch("https://bmowville.github.io/sql-mini-challenges/problems.json");
  if (!response.ok) throw new Error("SQL problems unavailable");
  const sql = Object.entries(await response.json()).map(([folder, entry]) => {
    const title = folder
      .slice(4)
      .replaceAll("_", " ")
      .replace(/^./, (s) => s.toUpperCase())
      .replace(/\b(sql|rfm|mrr|ltv|yoy|mom|sku)\b/gi, (s) => s.toUpperCase());
    return {
      folder,
      id: folder.slice(0, 3),
      title,
      brief: entry.question,
      solution: entry.query,
      schema: entry.tables,
      outputs: entry.expected,
    };
  });
  if (!sql.length) return;
  const choice = $("#choice");
  sql.forEach((v, i) => choice.add(new Option(v.id + " - " + v.title, i)));
  choice.value = Math.max(
    0,
    sql.findIndex((c) => c.id === "038"),
  );
  const label = (key) =>
    ({
      recent_7d_units: "Units sold in 7 days",
      next_open_po_date: "Next order due",
      net_available_units: "Available units",
      avg_daily_units: "Units per day",
      wau: "Weekly active users",
      prev_week_active: "Active last week",
      retained_from_prev: "Returned this week",
    })[key] ||
    key
      .replaceAll("_", " ")
      .replace(/^./, (a) => a.toUpperCase())
      .replace(/\bsku\b/gi, "SKU")
      .replace(/\bid\b/gi, "ID")
      .replace(/\busd\b/gi, "USD");
  function render(view) {
    const v = sql[choice.value],
      p = $("#panel");
    p.replaceChildren();
    if (view !== "results") {
      let pre = elem("pre", v[view]);
      pre.tabIndex = 0;
      p.append(pre);
      return;
    }
    v.outputs.forEach((out, index) => {
      let block = elem("div"),
        table = elem("table"),
        h = table.createTHead().insertRow(),
        tbody = table.createTBody();
      if (v.outputs.length > 1) p.append(elem("small", "Result " + (index + 1)));
      table.setAttribute("aria-label", v.title + " results " + (index + 1));
      out.columns.forEach((c) => {
        let th = elem("th", label(c));
        th.scope = "col";
        h.append(th);
      });
      out.rows.forEach((row) => {
        const r = tbody.insertRow();
        row.forEach((x, i) => {
          let cell = r.insertCell();
          cell.dataset.key = label(out.columns[i]);
          cell.textContent = x === null ? "NULL" : x;
        });
      });
      block.className = "result";
      block.append(table);
      p.append(block);
      if (block.scrollWidth > block.clientWidth || block.scrollHeight > block.clientHeight)
        block.tabIndex = 0;
    });
  }
  document.querySelectorAll("[data-view]").forEach(
    (b) =>
      (b.onclick = () => {
        press(b);
        render(b.dataset.view);
      }),
  );
  choice.onchange = () => {
    const c = sql[choice.value],
      desc = c.brief
        .replace(/[\x60*]/g, "")
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/^Goal:\s*/, "")
        .replace(/^./, (s) => s.toUpperCase());
    $("#source").href =
      "https://github.com/Bmowville/sql-mini-challenges/tree/main/challenges/" + c.folder;
    $("#problem").textContent = c.title;
    const first = desc.split("\n")[0].replace(/^Goal:\s*/, "");
    $("#intro").textContent =
      first.startsWith("-") ||
      first.endsWith(":") ||
      first.length < 37 ||
      first.startsWith("Input:")
        ? c.title
        : first;

    $("#try").href =
      "https://bmowville.github.io/sql-mini-challenges/challenge.html?id=" +
      encodeURIComponent(c.folder);
    $("#try").textContent = "Run query " + c.id + " in SQLite";
    $("#brief").textContent = desc;
    $("#more").hidden = !desc.includes("\n") && $("#intro").textContent === first;
    $("#more").open = false;
    press($("[data-view=results]"));
    render("results");
  };
  $(".workbench").hidden = false;
  choice.onchange();
}
loadProblems().catch(() => {
  $(".workbench").hidden = true;
});
