import {Resend} from 'resend';
import { ENV } from './env.js';

const hasResendKey = Boolean(ENV.RESEND_API_KEY);

export const resendClient = hasResendKey ? new Resend(ENV.RESEND_API_KEY) : null;
export const sender = {
    email: ENV.EMAIL_FROM,
    name: ENV.EMAIL_FROM_NAME,
};

if (!hasResendKey) {
    console.warn('RESEND_API_KEY is missing. Email sending is disabled.');
}