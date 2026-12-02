"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BibliotecaException = void 0;
class BibliotecaException extends Error {
    constructor(mensagem) {
        super(mensagem);
        this.name = "BibliotecaException";
    }
}
exports.BibliotecaException = BibliotecaException;
//# sourceMappingURL=BibliotecaException.js.map