"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateOTP = generateOTP;
exports.storeOTP = storeOTP;
exports.verifyOTP = verifyOTP;
function generateOTP(length = 6) {
    const digits = '0123456789';
    let otp = '';
    for (let i = 0; i < length; i++) {
        otp += digits[Math.floor(Math.random() * digits.length)];
    }
    return otp;
}
const otpStore = new Map();
function storeOTP(email, otp) {
    otpStore.set(email, { otp, expiresAt: Date.now() + 10 * 60 * 1000 });
}
function verifyOTP(email, otp) {
    const stored = otpStore.get(email);
    if (!stored || Date.now() > stored.expiresAt) {
        return false;
    }
    return stored.otp === otp;
}
//# sourceMappingURL=otp.js.map