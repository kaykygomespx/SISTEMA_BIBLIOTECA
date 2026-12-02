
import { BibliotecaException } from "./BibliotecaException";

export class ItemIndisponivelException extends BibliotecaException {

    constructor(codigo: string) {
        super(`Item ${codigo} está indisponível para empréstimo.`);
        this.name = "ItemIndisponivelException";
    }

}
