
const express = require("express");
const cors = require("cors");
const { generateEnquiryPDF } = require("./pdfGenerator");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Test API
app.get("/", (req, res) => {
  res.send("TURF AND TRACK Backend is running!");
});

// Generate PDF API
app.post("/api/generate-pdf", async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      facility,
      location,
      area,
      budget,
      description
    } = req.body;

    // Validate required fields
    if (!name || !phone || !facility || !location) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, phone, facility and location."
      });
    }

    const pdfBuffer = await generateEnquiryPDF({
      name,
      phone,
      email,
      facility,
      location,
      area,
      budget,
      description
    });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="Turf-And-Track-Enquiry.pdf"'
    );

    res.send(pdfBuffer);

  } catch (error) {
    console.error("PDF generation error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to generate PDF."
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
