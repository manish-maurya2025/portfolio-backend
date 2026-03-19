require("dotenv").config();

const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

/* Middleware */

app.use(express.json());
app.use(cors());

/* MongoDB Connection */

// mongoose.connect(process.env.MONGO_URI)
// .then(() => {
//     console.log("MongoDB Connected Successfully");
// })
// .catch((err) => {
//     console.log("MongoDB Error:", err.message);
// });

/* Nodemailer Transport */

const transporter = nodemailer.createTransport({

    host: "smtp.gmail.com",
    port: 465,
    secure: true,

    auth:{
        user: process.env.EMAIL,
        pass: process.env.PASSWORD
    }

});

/* Contact Form API */

app.post("/send", async (req,res)=>{

    const {name,email,message} = req.body;

    if(!name || !email || !message){
        return res.status(400).json({message:"All fields required"});
    }

    try{

        await transporter.sendMail({

            from: process.env.EMAIL,
            to: process.env.EMAIL,

            subject: "📩 New Portfolio Contact Message",

            html: `
            <h2>New Message from Portfolio</h2>

            <p><strong>Name:</strong> ${name}</p>

            <p><strong>Email:</strong> ${email}</p>

            <p><strong>Message:</strong></p>

            <p>${message}</p>
            `
        });

        res.json({message:"✅ Message sent successfully"});

    }
    catch(err){

        console.log("MAIL ERROR:", err);

        res.status(500).json({message:"Error sending message"});
    }

});

/* Start Server */

app.listen(5000,()=>{
    console.log("Server running on port 5000");
});