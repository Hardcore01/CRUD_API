
export interface UsuarioBase{
    id?:number;
    nombre:string;
    correo:string;
    clave:string;
}

export interface crearUsuario extends UsuarioBase{}

export interface editarUsuario extends UsuarioBase{  
    idUsuario: number;
} 
