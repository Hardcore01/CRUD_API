import { Component } from '@angular/core';

import {MatInputModule} from '@angular/material/input';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {MatFormFieldModule} from '@angular/material/form-field';

import { ProductoService } from '../../services/producto.service';
import{ producto } from '../../interfaces/producto';
import { ViewChild, inject, AfterViewInit } from '@angular/core';
import { Route, Router } from '@angular/router';
import { MatPaginator } from "@angular/material/paginator";  


@Component({
  selector: 'app-producto-buscar',
  standalone: true,
  imports: [MatInputModule, MatTableModule, MatFormFieldModule, MatPaginator],
  templateUrl: './producto-buscar.component.html',
  styleUrl: './producto-buscar.component.css'
})
export class ProductoBuscarComponent implements AfterViewInit{

    private productoService= inject(ProductoService);
    private router = inject(Router);
    public productoLista:producto[]=[]
    displayedColumns: string[] = ['idProducto', 'nombre', 'marca', 'precio'];
  
    
  
    dataSource = new MatTableDataSource<producto>([]);
  
     @ViewChild(MatPaginator) paginator!: MatPaginator;
  
    ngAfterViewInit() {
      this.dataSource.paginator = this.paginator;
    }
    applyFilter(event: Event) {
      const filterValue = (event.target as HTMLInputElement).value;
      this.dataSource.filter = filterValue.trim().toLowerCase();
    }
  
    constructor(){
      
      this.obtenerlistaProductos();
    }
  
    
    obtenerlistaProductos(){
      this.productoService.listaProducto().subscribe({
        next:(data)=>{
          if (data.value.length>0) {
            this.productoLista = data.value;
            this.dataSource.data= this.productoLista;
          }
        },
        error:(error)=>{
          console.log(error.message)
        }
      })
    }
  volver(){
    this.router.navigate(['inicio']);
  }

}
