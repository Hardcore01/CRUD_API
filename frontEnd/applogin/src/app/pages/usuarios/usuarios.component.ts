import { MatSnackBar } from '@angular/material/snack-bar';
import {  MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { DialogConfirmacionComponent } from '../dialog-confirmacion/dialog-confirmacion.component';
import { editarUsuario } from './../../interfaces/usuario';
import { AccesoService } from './../../services/acceso.service';
import { ObtenerUsuario } from './../../interfaces/obtener-usuario';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { inject } from '@angular/core';

//BOTONES
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButtonModule} from '@angular/material/button';
import { Router, RouterModule } from '@angular/router';

//tabla
import {AfterViewInit, ViewChild} from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { UsuarioBase } from '../../interfaces/usuario';
import { MatLabel } from "@angular/material/form-field";
import { InputModalityDetector } from '@angular/cdk/a11y';
import { MatDialog } from '@angular/material/dialog';



@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [MatButtonModule, MatDividerModule, MatIconModule, CommonModule, RouterModule,
    MatTableModule, MatPaginatorModule, MatLabel, MatInputModule, MatLabel, MatDialogModule],

  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.css'
})
export class UsuariosComponent implements AfterViewInit{

  private dialog = inject(MatDialog);
  private accesoService = inject(AccesoService);
  public usuariosLista: UsuarioBase[] = [];
  private matsnackBar = inject(MatSnackBar);
  private route = inject(Router);
  
  displayedColumns: string[] = ['idUsuario', 'nombre', 'correo', 'acciones'];  
  dataSource = new MatTableDataSource<UsuarioBase>([]);
  
  //paginador
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  
  
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.listaUsuarios();
  }
    applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  listaUsuarios():void {
    this.accesoService.listaUsuarios().subscribe({
      next: (data)=>{
        if(data.value.length > 0){
          this.usuariosLista = data.value;
          this.dataSource.data = this.usuariosLista;
        }
      }
    });
  }

  editarUsuario(id:number){
    this.route.navigate(['/registro', id]);
  }

  eliminarUsuario(id:number, nombre:string ){
    const DialogRef = this.dialog.open(DialogConfirmacionComponent, {
      data:{nombre}
    });

    DialogRef.afterClosed().subscribe((result:boolean)=>{
      if(result){
        this.accesoService.eliminarUsuario(id).subscribe({
          next:(res)=>{
            this.matsnackBar.open('Usuario eliminado con exito', 'Cerrar', {
            duration:3000,
            panelClass: ['mat-toolbar', 'mat-primary'] 
          });
          this.listaUsuarios();
        },
        error:(err)=>{
            this.matsnackBar.open('Error al eliminar el producto', '❌', { 
              duration: 3000,
              panelClass: ['mat-toolbar', 'mat-warn']
            });
          }
        })
      }
    });    

  }


  volver(){
    this.route.navigate(['inicio']);
  }

}
