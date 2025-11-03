import puppeteer from "puppeteer";
import ejs from "ejs";
import path from "path";

export async function exportResumePDF(data) {
  // Render both templates
  const resumeHtml = await ejs.renderFile(path.join("views", "resume.ejs"), { data });
  const projectsHtml = await ejs.renderFile(path.join("views", "projects.ejs"), { data });
  console.log("Rendered HTML for resume and projects.");
  // Merge both pages with a page break
  const fullHtml = `
    ${resumeHtml}
    <div style="page-break-before: always;"></div>
    ${projectsHtml}
  `;
    console.log("Combined HTML for PDF generation.");
  // Launch puppeteer
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setContent(fullHtml, { waitUntil: "networkidle0" });
    console.log("Puppeteer page content set.");
  // Generate PDF in memory
  const pdfBuffer = await page.pdf({
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
  });

  await browser.close();

  // Return the buffer instead of saving
  return pdfBuffer;
}
