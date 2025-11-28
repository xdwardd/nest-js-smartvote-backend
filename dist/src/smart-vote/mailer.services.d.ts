import { ConfigService } from '@nestjs/config';
export declare class MailerService {
    private configService;
    private transporter;
    constructor(configService: ConfigService);
    sendEmail({ to, subject, text, html, }: {
        to: string;
        subject: string;
        text: string;
        html: string;
    }): Promise<void>;
}
