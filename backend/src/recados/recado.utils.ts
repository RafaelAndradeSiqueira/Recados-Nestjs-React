import { Injectable } from "@nestjs/common";

@Injectable()
export class RecadoUtils {
    inverterString(str:string) {
        return str.split('').reverse().join('');
    }
}