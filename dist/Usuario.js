"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Usuario = void 0;
class Usuario {
    constructor(matricula, nome) {
        this.matricula = matricula;
        this.nome = nome;
        this.bloqueado = false;
    }
    getMatricula() {
        return this.matricula;
    }
    getNome() {
        return this.nome;
    }
    estaBloqueado() {
        return this.bloqueado;
    }
    setBloqueado(bloqueado) {
        this.bloqueado = bloqueado;
    }
}
exports.Usuario = Usuario;
//# sourceMappingURL=Usuario.js.map