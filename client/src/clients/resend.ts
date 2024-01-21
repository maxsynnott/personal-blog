import { config } from '@/config';
import { Resend } from 'resend';

export const resend = new Resend(config.services.email.apiKey);
