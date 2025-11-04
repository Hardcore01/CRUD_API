import { producto, crearProducto } from './../../interfaces/producto';
import { ProductoService } from './../../services/producto.service';
import { responseProducto } from './../../interfaces/responseProducto';


import { UsuarioBase } from './../../interfaces/usuario';
import { map } from 'rxjs/operators';
import { AccesoService } from './../../services/acceso.service';
import { Component, Injectable, OnInit, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';

import { NavBarComponent } from "../nav-bar/nav-bar.component";
import { RouterOutlet } from '@angular/router';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';


import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from "@angular/material/input"
import { Router } from '@angular/router';
import { FormProductoComponent } from '../form-producto/form-producto.component';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';


@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, RouterLink,
           MatIconModule, MatButtonModule, MatOptionModule, MatSelectModule],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements OnInit {

  nombreUsuario: string | null = "";
  totalProducto: number=0;
  totalUsuario: number=0;

  
  router = inject(Router);

  constructor(private ProductoService:ProductoService,
              private AccesoService:AccesoService
  ){}

  form:any

  ngOnInit(): void {
    this.nombreUsuario = localStorage.getItem('nombreUsuario');

    this.ProductoService.totalProductos().subscribe(response=>{
      console.log("respuesta:", response)
      this.totalProducto = response.total;
    })
    this.AccesoService.totalUsuarios().subscribe((response:number)=>{
      this.totalUsuario = response;
    });
  }

  guardarCambio(producto:crearProducto){
    this.ProductoService.agregarProducto(producto).subscribe(()=>{
      this.router.navigate(["productos"])
    })
  }
 
}
