import { responseProducto } from './../interfaces/responseProducto';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../settings/appsettings';
import { Observable } from 'rxjs';
import { producto } from '../interfaces/producto';



@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private http = inject(HttpClient);
  private baseUrl:string= appsettings.apiUrl;

  constructor() { }

  listaProducto ():Observable<responseProducto>{
    return this.http.get<responseProducto>(`${this.baseUrl}Producto/Lista`);
  }

  agregarProducto(objeto:producto):Observable<responseProducto>{
    return this.http.post<responseProducto>(`${this.baseUrl}Producto/ProductoCrear`, objeto);
  }

  totalProductos():Observable<responseProducto>{
    return this.http.get<responseProducto>(`${this.baseUrl}Producto/Lista`);
  }

  eliminarProducto(id:number):Observable<responseProducto>{
    return this.http.delete<responseProducto>(`${this.baseUrl}Producto/ProductoEliminar/${id}`);
  }

  actualizarProducto(id: number, objeto:producto):Observable<responseProducto>{
    return this.http.put<responseProducto>(`${this.baseUrl}Producto/ProductoActualizar/${id}`, objeto);
  }
  buscarProducto(id:number):Observable<responseProducto>{
    return this.http.get<responseProducto>(`${this.baseUrl}Producto/${id}`);
  }

  buscarProductoPorNombre(nombre:string):Observable<responseProducto>{
    return this.http.get<responseProducto>(`${this.baseUrl}Producto/BuscarPorNombre/${nombre}`);
  }


}
