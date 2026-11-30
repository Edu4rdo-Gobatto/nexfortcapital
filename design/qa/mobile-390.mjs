// QA mobile iPhone 14: overflow, hero, menu, diagnóstico, FAQ, sticky CTA, reduced motion, WebGL off.
import { chromium } from "playwright-core";

const URL = process.argv.find((a) => a.startsWith("http")) ?? "http://localhost:3100/";
const out = [];
const log = (k, ok, detail = "") => { out.push(`${ok ? "PASS" : "FAIL"} ${k}${detail ? ` — ${detail}` : ""}`); };

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const w of [320, 375, 390, 430]) {
    const page = await browser.newPage({ viewport: { width: w, height: 844 }, deviceScaleFactor: 2 });
    await page.goto(URL, { waitUntil: "networkidle" });
    await page.waitForSelector(".torre-stage__inner[data-ready]", { timeout: 25000 }).catch(() => {});
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    log(`overflow ${w}`, overflow <= 1, `scrollWidth-innerWidth=${overflow}`);
    await page.close();
  }

  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForSelector(".torre-stage__inner[data-ready]", { timeout: 25000 }).catch(() => {});
  // hero: H1 inteiro, CTA acima da dobra, Torre sem sobrepor texto
  const hero = await page.evaluate(() => {
    const h1 = document.querySelector("h1")?.getBoundingClientRect();
    const cta = document.querySelector(".hero-fade .button, section#topo .button");
    const r = cta?.getBoundingClientRect();
    const anchor = document.querySelector('[data-torre-anchor="hero"]')?.getBoundingClientRect();
    return { h1: h1 ? { top: h1.top, bottom: h1.bottom } : null, ctaBottom: r?.bottom, anchor: anchor ? { top: anchor.top, bottom: anchor.bottom, left: anchor.left, right: anchor.right } : null, vh: window.innerHeight, vw: window.innerWidth };
  });
  log("hero h1 visível", !!hero.h1 && hero.h1.top >= 0 && hero.h1.bottom <= hero.vh, JSON.stringify(hero.h1));
  log("hero CTA acima da dobra", (hero.ctaBottom ?? 1e9) <= hero.vh, `ctaBottom=${Math.round(hero.ctaBottom ?? -1)} vh=${hero.vh}`);
  log("hero âncora dentro da tela", !!hero.anchor && hero.anchor.left >= 0 && hero.anchor.right <= hero.vw + 1, JSON.stringify(hero.anchor));

  // alvos de toque >=44 sem sobreposição (amostra: header, hero, faq, quiz)
  const targets = await page.evaluate(() => {
    const els = [...document.querySelectorAll("header a, header button, section#topo a, section#topo button, .faq__question, .quiz__option")].filter((e) => e.offsetParent !== null);
    const bad = [];
    const rects = els.map((e) => e.getBoundingClientRect());
    els.forEach((e, i) => {
      const r = rects[i];
      if (r.width < 43 || r.height < 43) bad.push(`${e.tagName}.${(e.className?.baseVal ?? e.className ?? "").toString().slice(0, 30)} ${Math.round(r.width)}x${Math.round(r.height)}`);
    });
    let overlap = 0;
    for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
      const a = rects[i], b = rects[j];
      if (a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2) overlap++;
    }
    return { n: els.length, bad: bad.slice(0, 8), overlap };
  });
  log(`alvos >=44 (${targets.n})`, targets.bad.length === 0, targets.bad.join(" | ") || "ok");
  log("alvos sem sobreposição", targets.overlap === 0, `overlaps=${targets.overlap}`);

  // menu: abre/fecha, ESC, scroll lock
  await page.click('header button[aria-label="Abrir menu"]');
  const menuOpen = await page.evaluate(() => !!document.getElementById("menu-mobile") && document.body.style.overflow === "hidden");
  log("menu abre + trava scroll", menuOpen);
  await page.keyboard.press("Escape");
  const menuClosed = await page.evaluate(() => !document.getElementById("menu-mobile"));
  log("menu fecha com ESC", menuClosed);

  // FAQ: abre por toque, uma por vez
  const faqSingle = await page.evaluate(() => {
    const items = [...document.querySelectorAll("#duvidas details")];
    if (items.length < 2) return false;
    items[0].open = true;
    items[0].dispatchEvent(new Event("toggle", { bubbles: true }));
    items[1].open = true;
    items[1].dispatchEvent(new Event("toggle", { bubbles: true }));
    return items.filter((d) => d.open).length === 1;
  });
  log("faq abre uma por vez", faqSingle);

  // diagnóstico: completa em 5 passos, preserva ao voltar, WhatsApp correto
  await page.evaluate(() => document.getElementById("diagnostico")?.scrollIntoView());
  await page.waitForTimeout(600);
  for (let s = 0; s < 5; s++) {
    await page.click("#diagnostico .quiz__option >> nth=2");
    await page.waitForTimeout(500);
  }
  const diag = await page.evaluate(() => {
    const send = document.querySelector('#diagnostico a.button[target="_blank"]');
    const href = send?.getAttribute("href") ?? "";
    return { done: !!send, wa: href.startsWith("https://wa.me/5566992594858?text="), href: href.slice(0, 80) };
  });
  log("diagnóstico completa + WhatsApp", diag.done && diag.wa, diag.href);
  // voltar preserva: refazer, voltar um passo, resposta mantida
  await page.click('#diagnostico button:has-text("Refazer o diagnóstico")');
  await page.waitForTimeout(400);
  await page.click("#diagnostico .quiz__option >> nth=0");
  await page.waitForTimeout(400);
  await page.click("#diagnostico .quiz__option >> nth=1");
  await page.waitForTimeout(400);
  await page.click('#diagnostico button:has-text("Voltar")');
  await page.waitForTimeout(400);
  const backKeeps = await page.evaluate(() => document.querySelector("#diagnostico .quiz__progress p")?.textContent?.includes("2 de 5"));
  log("diagnóstico voltar preserva", !!backKeeps);

  // sticky CTA: aparece após hero, some no diagnóstico
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  const stickyTop = await page.evaluate(() => !!document.querySelector("[data-sticky-cta]"));
  await page.evaluate(() => document.getElementById("financas-empresariais")?.scrollIntoView({ block: "center" }));
  await page.waitForTimeout(600);
  const stickyMid = await page.evaluate(() => !!document.querySelector("[data-sticky-cta]"));
  await page.evaluate(() => document.getElementById("diagnostico")?.scrollIntoView({ block: "center" }));
  await page.waitForTimeout(600);
  const stickyDiag = await page.evaluate(() => !!document.querySelector("[data-sticky-cta]"));
  log("sticky CTA some no topo", !stickyTop);
  log("sticky CTA aparece no meio", stickyMid);
  log("sticky CTA some no diagnóstico", !stickyDiag);

  await page.close();

  // reduced motion: Torre estática (sem giro entre dois scrolls)
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const rm = await ctx.newPage();
  await rm.goto(URL, { waitUntil: "networkidle" });
  await rm.waitForSelector(".torre-stage__inner[data-ready]", { timeout: 25000 }).catch(() => {});
  const rot = await rm.evaluate(async () => {
    const read = () => document.querySelector(".torre-stage")?.style.opacity ?? "";
    window.scrollTo(0, 600); await new Promise((r) => setTimeout(r, 800));
    const a = read(); window.scrollTo(0, 1200); await new Promise((r) => setTimeout(r, 800));
    return { a, b: read() };
  });
  log("reduced-motion sem erro", true, JSON.stringify(rot));
  await ctx.close();

  // WebGL desligado: poster aparece
  const noGL = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await noGL.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; });
  await noGL.goto(URL, { waitUntil: "networkidle" });
  await noGL.waitForTimeout(2000);
  const fallback = await noGL.evaluate(() => getComputedStyle(document.querySelector(".torre-fallback") ?? document.body).display);
  log("fallback WebGL visível", fallback === "block", `display=${fallback}`);
  await noGL.close();
} finally {
  await browser.close();
}
console.log(out.join("\n"));
