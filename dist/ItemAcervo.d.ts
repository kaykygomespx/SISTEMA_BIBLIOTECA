import { Emprestavel } from "./Emprestavel";
export declare abstract class ItemAcervo implements Emprestavel {
    private codigo;
    private titulo;
    private disponivel;
    constructor(codigo: string, titulo: string);
    getCodigo(): string;
    getTitulo(): string;
    estaDisponivel(): boolean;
    marcarComoEmprestado(): void;
    marcarComoDevolvido(): void;
    abstract prazoEmprestimoDias(): number;
}
//# sourceMappingURL=ItemAcervo.d.ts.map