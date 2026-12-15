import puppeteer from "puppeteer";

export const savePdf = async (url = "http://localhost:3000") => {
  const browser = await puppeteer.launch({
    headless: true,
  });
  const page = await browser.newPage();

  await page.setUserAgent(
    "Puppeteer/5.5.0 (Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/86.0.4240.75 Safari/537.36"
  );

  await page.goto(url, {
    waitUntil: "networkidle0",
  });

  await page.emulateMediaType("print");
  await page.evaluate(() => document.fonts.ready);

  const contentHeight = await page.evaluate(() => {
    const paper = document.querySelector("main > div");
    return paper
      ? Math.ceil(paper.getBoundingClientRect().height)
      : document.body.scrollHeight;
  });

  const pdf = await page.pdf({
    width: "794px",
    height: `${Math.max(contentHeight + 2, 1123)}px`,
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });

  await browser.close();

  return pdf;
};
