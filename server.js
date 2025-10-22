import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

// Load env variables
dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Email route
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER, // from .env
      pass: process.env.EMAIL_PASS, // from .env
    },
  });

  const mailOptions = {
    from: email,
    to: process.env.EMAIL_USER, // same email as receiver
    subject: `Portfolio Contact: ${name}`,
    text: message,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Message sent!" });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Failed to send" });
  }
});

// Use PORT from .env or fallback to 5000
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
