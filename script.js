import express from "express";
import cors from "cors";
import { exportResumePDF } from "./helpers/exportPdf.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "10mb" })); // Allow larger payloads if needed

app.get("/", (req, res) => {
  res.send("✅ Resume PDF generation service is running.");
});

app.post("/generate-resume", async (req, res) => {
  try {
    const requestData = req.body;
    console.log("Received data for PDF generation:", requestData);
    const pdfBuffer = await exportResumePDF(requestData);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=resume.pdf");
    res.status(200).send(pdfBuffer);
  } catch (error) {
    console.error("Error generating PDF:", error);
    res.status(500).send({ error: "Failed to generate PDF." });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
