import { DialogRef } from '@angular/cdk/dialog';
import { producto } from './../../interfaces/producto';
import { ProductoService } from './../../services/producto.service';
import { Component, inject, AfterViewInit } from '@angular/core';
import {MatDividerModule} from '@angular/material/divider';

import {MatTableModule} from '@angular/material/table';
import { ViewChild} from '@angular/core';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource} from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { FormProductoComponent } from '../form-producto/form-producto.component';
import { DialogConfirmacionComponent } from '../dialog-confirmacion/dialog-confirmacion.component';
import { filter } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

import { Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';


import {MatDialogModule, MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle} from '@angular/material/dialog';


@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [ MatTableModule, MatPaginatorModule, RouterLink, MatButtonModule, MatIconModule, 
              MatInputModule,MatFormFieldModule, MatDialogModule],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent implements AfterViewInit{
  [x: string]: any;

  
  private dialog = inject(MatDialog);
  private productoService= inject(ProductoService);
  private router = inject(Router);
  private matsnackBar = inject(MatSnackBar);
  public productoLista:producto[]=[]
  displayedColumns: string[] = ['idProducto', 'nombre', 'marca', 'precio', 'acciones'];

  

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

  //metodo para eliminar un producto
  eliminarProducto (id:number, nombre:string){
    const DialogRef = this.dialog.open(DialogConfirmacionComponent, {
      data:{nombre}
    });
    
    //se abre el dialog de confirmacion
    //y se espera a que se cierre para ejecutar el codigo
    DialogRef.afterClosed().subscribe((result:boolean) =>{
      if (result){
        this.productoService.eliminarProducto(id).subscribe({
          next:(res)=>{ 
            this.matsnackBar.open('Producto eliminado correctamente', '✅', { 
              duration:4000,
              panelClass: ['mat-toolbar', 'mat-primary'] 
            });
            this.obtenerlistaProductos(); //vuelve a cargar la lista de productos
          },
          error:(err)=>{
            this.matsnackBar.open('Error al eliminar el producto', '❌', { 
              duration: 3000,
              panelClass: ['mat-toolbar', 'mat-warn']
            });
          }
        })
      }
    })
  }

  //metodo para editar un producto
  editarProducto(idProducto:number){
    this.router.navigate(['/formulario', idProducto]);
  }

}
