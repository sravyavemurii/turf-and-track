
import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  MenuItem
} from "@mui/material";

function QuoteForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    facility: "",
    location: "",
    area: "",
    budget: "",
    description: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  // Replace this with your company's WhatsApp number
  // Include country code 91, without + or spaces
  const companyWhatsApp = "919989979961";

  const message = `
Hi TURF AND TRACK,

I would like to enquire about a sports infrastructure project.

Customer Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Facility: ${formData.facility}
Location: ${formData.location}
Area: ${formData.area}
Budget: ${formData.budget}

Project Description:
${formData.description}

Please contact me regarding my enquiry.

Thank you.
`;

  const whatsappURL =
    `https://wa.me/${companyWhatsApp}?text=${encodeURIComponent(message)}`;

  // Open WhatsApp directly from the submit click
  window.open(whatsappURL, "_blank");

  try {
    const response = await fetch(
      "http://localhost:5000/api/generate-pdf",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      }
    );

    if (!response.ok) {
      throw new Error("PDF generation failed");
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Turf-And-Track-Enquiry.pdf";
    link.click();

    window.URL.revokeObjectURL(url);

    alert("Enquiry PDF downloaded successfully!");
  } catch (error) {
    console.error(error);
    alert("WhatsApp opened, but PDF generation failed. Please check your backend.");
  } finally {
    setLoading(false);
  }
};

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {/* <Typography variant="h5" gutterBottom>
        Request a Quote
      </Typography> */}

      <TextField
        fullWidth size='small' margin="normal" label="Customer Name"
        name="name" required value={formData.name}
        onChange={handleChange}
      />

      <TextField
        fullWidth size='small'margin="normal" label="Phone Number"
        name="phone" required value={formData.phone}
        onChange={handleChange}
      />

      <TextField
        fullWidth size='small'margin="normal" label="Email Address"
        name="email" type="email" value={formData.email}
        onChange={handleChange}
      />

      <TextField
        select size='small'fullWidth margin="normal" label="Facility Required"
        name="facility" required value={formData.facility}
        onChange={handleChange}
      >
        {[
          "Running Track",
          "Cricket Ground",
          "Football Ground",
          "Badminton Court",
          "Pickleball Court",
          "Basketball Court",
          "Children's Play Area",
          "Other"
        ].map((item) => (
          <MenuItem key={item} value={item}>
            {item}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        fullWidth size='small' margin="normal" label="Project Location"
        name="location" required value={formData.location}
        onChange={handleChange}
      />

      <TextField
        fullWidth  size='small'margin="normal" label="Approximate Area"
        name="area" value={formData.area}
        onChange={handleChange}
      />

      <TextField
        fullWidth  size='small'margin="normal" label="Estimated Budget"
        name="budget" value={formData.budget}
        onChange={handleChange}
      />

      <TextField
        fullWidth size='small'margin="normal" multiline rows={4}
        label="Project Description"
        name="description" value={formData.description}
        onChange={handleChange}
      />

      <Button
        type="submit"
        variant="contained"
        disabled={loading}
        sx={{ mt: 2, backgroundColor: "#201ea1" }}
      >
        {loading ? "Processing..." : "Submit Enquiry"}
      </Button>
      <Typography
  variant="caption"
  color="text.secondary"
  sx={{ display: "block", mt: 1 }}
>
  You will be redirected to WhatsApp to submit your enquiry.
</Typography>
    </Box>
  );
}

export default QuoteForm;
