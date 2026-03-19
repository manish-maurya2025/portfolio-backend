require("dotenv").config();

const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

/* Middleware */
app.use(express.json());

app.use(cors({
  origin: "https://maneeshportfoliofrontend-lvcd.vercel.app"
}));

/* MongoDB Connection */
// mongoose.connect(process.env.MONGO_URI)
// .then(() => console.log("MongoDB Connected ✅"))
// .catch(err => console.log("MongoDB Error:", err));

/* Nodemailer Transport */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

/* Contact API */
app.post("/send", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "📩 New Portfolio Contact Message",
      html: `
        <h2>New Message</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b> ${message}</p>
      `
    });

    res.json({ message: "Message sent successfully ✅" });

  } catch (err) {
    console.log("MAIL ERROR:", err);
    res.status(500).json({ message: "Error sending message" });
  }
});
console.log("EMAIL:", process.env.EMAIL_USER);
console.log("PASS:", process.env.EMAIL_PASS);

/* Server */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});