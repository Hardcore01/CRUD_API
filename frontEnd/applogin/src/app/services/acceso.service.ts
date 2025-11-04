import { responseAccess } from './../interfaces/responseAcccess';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../settings/appsettings';
import { crearUsuario, editarUsuario } from '../interfaces/usuario';
import { login } from '../interfaces/login';
import { map, Observable } from 'rxjs';
import { ObtenerUsuario } from '../interfaces/obtener-usuario';

@Injectable({
  providedIn: 'root'
})
export class AccesoService {

  private http= inject(HttpClient);
  private urlBase:string= appsettings.apiUrl;

  constructor() { }

  registrarse(objeto:crearUsuario):Observable<responseAccess>{
    return this.http.post<responseAccess>(`${this.urlBase}Acceso/Registrarse`, objeto);
  }

  login (objeto:login):Observable<responseAccess>{
    return this.http.post<responseAccess>(`${this.urlBase}Acceso/Login`, objeto)
  }

  validarToken (token:string):Observable<responseAccess>{
    return this.http.get<responseAccess>(`${this.urlBase}Acceso/ValidarToken?token=${token}`);
  }

  listaUsuarios():Observable<ObtenerUsuario>{
    return this.http.get<ObtenerUsuario>(`${this.urlBase}Acceso/Lista`);
  }
  
  totalUsuarios():Observable<number>{
    return this.http.get<ObtenerUsuario>(`${this.urlBase}Acceso/lista`).
    pipe(map(response => response.total));
  }
  buscarUsuario(idUsuario:number):Observable<ObtenerUsuario>{
    return this.http.get<ObtenerUsuario>(`${this.urlBase}Acceso/buscarUsuario/${idUsuario}`);
  }
  actualizarUsuario(idUsuario:number, objeto:editarUsuario):Observable<responseAccess>{
    return this.http.put<responseAccess>(`${this.urlBase}Acceso/actualizarUsuario/${idUsuario}`, objeto);
  }
  eliminarUsuario(idUsuario:number):Observable<responseAccess>{
    return this.http.delete<responseAccess>(`${this.urlBase}Acceso/eliminarUsuario/${idUsuario}`);
  }
}
