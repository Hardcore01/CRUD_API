import { UsuarioBase } from "./usuario";    

export interface ObtenerUsuario {
    value : UsuarioBase[];
    total : number;
}