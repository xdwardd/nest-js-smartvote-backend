export declare function generateOTP(length?: number): string;
export declare function storeOTP(email: string, otp: string): void;
export declare function verifyOTP(email: string, otp: string): boolean;
