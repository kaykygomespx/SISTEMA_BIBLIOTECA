"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Emprestimo = void 0;
class Emprestimo {
    constructor(usuario, item) {
        this.usuario = usuario;
        this.item = item;
        this.dataEmprestimo = new Date();
        this.dataPrevistaDevolucao = new Date();
        this.dataPrevistaDevolucao.setDate(this.dataEmprestimo.getDate() + item.prazoEmprestimoDias());
    }
    getUsuario() {
        return this.usuario;
    }
    getItem() {
        return this.item;
    }
    getDataEmprestimo() {
        return this.dataEmprestimo;
    }
    getDataPrevistaDevolucao() {
        return this.dataPrevistaDevolucao;
    }
}
exports.Emprestimo = Emprestimo;
//# sourceMappingURL=Emprestimo.js.map