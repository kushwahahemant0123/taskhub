import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
dotenv.config();
const fromEmail = process.env.FROM_EMAIL;
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: fromEmail,
        pass: process.env.EMAIL_PASS,
    },
});



export const sendEmail = async (to, subject, html) => {
    try {
        const info = await transporter.sendMail({
            from: `TaskHub < ${fromEmail}>`,
            to: to,
            subject: subject,
            html: html,

        });
        console.log("succesfully sent email", info.messageId);
        return true;

    } catch (error) {
        console.log("fail to send email", error);
        return false;
    }


}
