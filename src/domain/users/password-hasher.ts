import crypto        from 'crypto';
import { promisify } from 'util';

const scryptAsync = promisify(crypto.scrypt);

const SALT_LENGTH = 16;
const KEY_LENGTH = 64;


export default class PasswordHasher {
    static generateSalt(): string {
        return crypto.randomBytes(SALT_LENGTH).toString('hex');
    }

    static async hash(password: string, salt: string): Promise<string> {
        const derivedKey = await scryptAsync(password, salt, KEY_LENGTH) as Buffer;

        return derivedKey.toString('hex');
    }
}
