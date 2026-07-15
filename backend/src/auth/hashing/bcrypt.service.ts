import { HashingService } from "./hasing.service";
import * as bcrypt from 'bcryptjs';

export class BcryptService extends HashingService {

    async hash(password: string): Promise<string> {
        const salt = bcrypt.genSaltSync();
        return bcrypt.hash(password, salt);
    };

    async compare(password: string, hashedPassword: string): Promise<boolean> {
        return bcrypt.compare(password, hashedPassword);
    }
}