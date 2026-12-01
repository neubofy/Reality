import crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;
const SALT_LENGTH = 16;
const TAG_LENGTH = 16;

/**
 * Derives a 32-byte key from SESSION_SECRET and per-message salt using HKDF-SHA256
 * (fast, non-blocking, and safe for high-entropy server secrets).
 */
const getKey = (secret: string, salt: Buffer): Buffer => {
    return Buffer.from(crypto.hkdfSync('sha256', Buffer.from(secret, 'utf8'), salt, Buffer.from('reality-session-cookie-v2'), 32));
};

export const encryptString = (text: string): string => {
    const secret = process.env.SESSION_SECRET;
    if (!secret || secret.length < 32) {
        throw new Error('SESSION_SECRET environment variable must be defined and at least 32 characters');
    }

    const salt = crypto.randomBytes(SALT_LENGTH);
    const iv = crypto.randomBytes(IV_LENGTH);
    const key = getKey(secret, salt);

    const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
    const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
    const tag = cipher.getAuthTag();

    return Buffer.concat([salt, iv, tag, encrypted]).toString('base64');
};

export const decryptString = (encryptedPayload: string): string => {
    const secret = process.env.SESSION_SECRET;
    if (!secret || secret.length < 32) {
        throw new Error('SESSION_SECRET environment variable must be defined and at least 32 characters');
    }

    const payload = Buffer.from(encryptedPayload, 'base64');
    if (payload.length < SALT_LENGTH + IV_LENGTH + TAG_LENGTH) {
        throw new Error('Malformed encrypted payload');
    }

    const salt = payload.subarray(0, SALT_LENGTH);
    const iv = payload.subarray(SALT_LENGTH, SALT_LENGTH + IV_LENGTH);
    const tag = payload.subarray(SALT_LENGTH + IV_LENGTH, SALT_LENGTH + IV_LENGTH + TAG_LENGTH);
    const encryptedText = payload.subarray(SALT_LENGTH + IV_LENGTH + TAG_LENGTH);

    const key = getKey(secret, salt);
    const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
    decipher.setAuthTag(tag);

    return Buffer.concat([decipher.update(encryptedText), decipher.final()]).toString('utf8');
};
