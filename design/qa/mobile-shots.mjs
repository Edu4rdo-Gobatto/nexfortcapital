// Screenshots 390x844: hero, diagnóstico (pergunta + resultado), FAQ, footer.
import { chromium } from "playwright-core";

const URL = process.argv.find((a) => a.startsWith("http")) ?? "http://localhost:3100/";
const dir = process.argv.find((a) => a.startsWith("--dir="))?.split("=")[1] ?? "design/qa/saida/mobile";
const { mkdirSync } = await import("node:fs");
mkdirSync(dir, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await page.goto(URL, { waitUntil: "networkidle" });
await page.waitForSelector(".torre-stage__inner[data-ready]", { timeout: 25000 }).catch(() => {});
await page.waitForTimeout(2200);
await page.screenshot({ path: `${dir}/hero.png` });
await page.getByRole("link", { name: "Fazer diagnóstico de 1 minuto" }).click();
await page.waitForTimeout(1200);
await page.screenshot({ path: `${dir}/diagnostico.png` });
for (let s = 0; s < 5; s++) {
  await page.click("#diagnostico .quiz__option >> nth=2");
  await page.waitForTimeout(500);
}
await page.waitForTimeout(600);
await page.screenshot({ path: `${dir}/diagnostico-resultado.png` });
await page.evaluate(() => document.getElementById("duvidas")?.scrollIntoView({ block: "start" }));
await page.waitForTimeout(1200);
await page.evaluate(() => document.querySelector("#duvidas details")?.setAttribute("open", ""));
await page.waitForTimeout(600);
await page.screenshot({ path: `${dir}/faq.png` });
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(1200);
await page.screenshot({ path: `${dir}/footer.png` });
await browser.close();
console.log(`screenshots em ${dir}/`);
