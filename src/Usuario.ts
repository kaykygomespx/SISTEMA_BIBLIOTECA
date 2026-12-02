
export class Usuario {

    private matricula: string;
    private nome: string;
    private bloqueado: boolean;

    constructor(matricula: string, nome: string) {
        this.matricula = matricula;
        this.nome = nome;
        this.bloqueado = false;
    }

    public getMatricula(): string {
        return this.matricula;
    }

    public getNome(): string {
        return this.nome;
    }

    public estaBloqueado(): boolean {
        return this.bloqueado;
    }

    public setBloqueado(bloqueado: boolean): void {
        this.bloqueado = bloqueado;
    }

}
