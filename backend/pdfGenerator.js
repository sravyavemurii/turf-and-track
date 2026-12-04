
const PDFDocument = require("pdfkit");
const path = require("path");

const logoPath = path.join(
  __dirname,
  "assests",
  "iconic.png"
);

function generateEnquiryPDF(data) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: "A4",
        margins: {
          top: 50,
          bottom: 50,
          left: 50,
          right: 50
        },
       
      });

      const chunks = [];

      doc.on("data", (chunk) => chunks.push(chunk));

      doc.on("end", () => {
        resolve(Buffer.concat(chunks));
      });

      doc.on("error", reject);

      const pageWidth = 495;
      const left = 50;
      let y = 50;

      // HEADER
      doc.rect(0, 0, 595, 135).fill("#17232e");
doc.image(logoPath, 50, 25, {
  fit: [150, 65]
});
      

      

      doc
        .fillColor("#ffffff")
        .font("Helvetica")
        .fontSize(10)
        .text("CUSTOMER PROJECT ENQUIRY", left, 100);

      y = 165;

      // DATE
      doc
        .fillColor("#666666")
        .font("Helvetica")
        .fontSize(10)
        .text(`Enquiry Date: ${new Date().toLocaleDateString("en-IN")}`, left, y);

      y += 35;

      // SECTION HEADING
      function addHeading(title) {
        doc
          .fillColor("#055520")
          .font("Helvetica-Bold")
          .fontSize(14)
          .text(title, left, y);

        y += 25;

        doc
          .moveTo(left, y)
          .lineTo(left + pageWidth, y)
          .strokeColor("#dddddd")
          .stroke();

        y += 15;
      }

      // FIELD
      function addField(label, value) {
        const safeValue = String(value || "Not provided")
          .replace(/[\r\n]+/g, " ")
          .trim();

        doc
          .fillColor("#333333")
          .font("Helvetica-Bold")
          .fontSize(10)
          .text(label, left, y, { width: 145 });

        doc
          .fillColor("#555555")
          .font("Helvetica")
          .fontSize(10)
          .text(safeValue, left + 150, y, {
            width: 345,
            lineGap: 3
          });

        const valueHeight = doc.heightOfString(safeValue, {
          width: 345,
          font: "Helvetica",
          fontSize: 10,
          lineGap: 3
        });

        y += Math.max(24, valueHeight + 10);
      }

      // CUSTOMER DETAILS
      addHeading("CUSTOMER DETAILS");

      addField("Customer Name", data.name);
      addField("Phone Number", data.phone);
      addField("Email Address", data.email);

      y += 12;

      // PROJECT DETAILS
      addHeading("PROJECT DETAILS");

      addField("Facility Required", data.facility);
      addField("Project Location", data.location);
      addField("Approx. Area", data.area);
      addField("Estimated Budget", data.budget);

      y += 12;

      // DESCRIPTION
      addHeading("PROJECT DESCRIPTION");

      const description = String(
        data.description || "No additional details provided."
      ).slice(0, 2000);

      doc
        .fillColor("#555555")
        .font("Helvetica")
        .fontSize(10)
        .text(description, left, y, {
          width: pageWidth,
          lineGap: 5
        });

      // FOOTER
      doc
        .moveTo(left, 750)
        .lineTo(left + pageWidth, 750)
        .strokeColor("#dddddd")
        .stroke();

      doc
        .fillColor("#17232e")
        .font("Helvetica-Bold")
        .fontSize(10)
        .text("Thank you for choosing TURF AND TRACK!", left, 765, {
          width: pageWidth,
          align: "center"
        });

      doc
        .fillColor("#777777")
        .font("Helvetica")
        .fontSize(8)
        .text("Sports Infrastructure | Design | Development | Installation",
          left, 782, {
            width: pageWidth,
            align: "center"
          });

      doc.end();

    } catch (error) {
      reject(error);
    }
  });
}

module.exports = { generateEnquiryPDF };
