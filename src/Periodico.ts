
import { ItemAcervo } from "./ItemAcervo";

export class Periodico extends ItemAcervo {

    constructor(codigo: string, titulo: string) {
        super(codigo, titulo);
    }

    public prazoEmprestimoDias(): number {
        return 3;
    }

}
