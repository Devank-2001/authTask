const nodemailer = require("nodemailer");


   const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

const sendMail = async (to, subject, html) => {
  try {
  


    const option = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      html,
    };

    await transporter.sendMail(option);
    console.log(to, subject, html,user,pass );
    console.log("Verification email sent");
  } catch (error) {
    console.log("Error sending mail", error);
  }
};

module.exports = sendMail;


