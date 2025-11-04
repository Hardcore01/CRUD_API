import { routes } from './../../app.routes';
import { AccesoService } from './../../services/acceso.service';
import { AfterViewInit, Component, inject, ViewChild } from '@angular/core';

import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { Router, Route } from '@angular/router';
import { MatInput } from '@angular/material/input';

import { MatIconModule } from '@angular/material/icon';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';


import { UsuariosComponent } from '../usuarios/usuarios.component';
import { UsuarioBase } from '../../interfaces/usuario';
import { ObtenerUsuario } from '../../interfaces/obtener-usuario';
import { MatFormField, MatLabel } from "@angular/material/form-field";

@Component({
  selector: 'app-usuarias-buscar',
  standalone: true,
  imports: [MatButtonModule, MatTableModule, MatIconModule,
           MatInput, MatPaginatorModule, MatFormField, MatLabel],
  templateUrl: './usuarias-buscar.component.html',
  styleUrl: './usuarias-buscar.component.css'
})
export class UsuariasBuscarComponent implements AfterViewInit{

  private accesoService = inject(AccesoService);
  public usuariosLista: UsuarioBase[] = [];
  private router = inject(Router);

  displayedColumns: string[] = ['idUsuario', 'nombre', 'correo'];  
    dataSource = new MatTableDataSource<UsuarioBase>([]);

    @ViewChild(MatPaginator) paginator!: MatPaginator;
  

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.listaUsuarios();
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  listaUsuarios():void{
    this.accesoService.listaUsuarios().subscribe({
      next: (data)=>{
        if(data.value.length > 0){
          this.usuariosLista = data.value;
          this.dataSource.data = this.usuariosLista;
        }
      }
    });
  }


  volver(){
    this.router.navigate(['inicio']);
  }

}
