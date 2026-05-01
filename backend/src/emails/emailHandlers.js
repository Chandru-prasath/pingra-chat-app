import { resendClient, sender } from "../lib/resend.js"
import { createWelcomeEmailTemplate } from "./emailTemplates.js"

export const sendWelcomeEmail = async (email, name, clientURL) => {
    if (!resendClient) {
        console.warn(`Skipping welcome email: RESEND_API_KEY not configured for ${email}`);
        return;
    }

    const { data, error } = await resendClient.emails.send({
        from: `${sender.name} <${sender.email}>`,
        to: email,
        subject: "Welcome to chatifyy!🥳",
        html: createWelcomeEmailTemplate(name, clientURL)
    });
    if (error) {
        console.error("Error sending welcome email:", error);
        throw new Error("Failed to send welcome email");
    }
    console.log("Welcome Email sent successfully!", data);
}