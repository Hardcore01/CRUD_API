
  import { ObtenerUsuario } from './../../interfaces/obtener-usuario';

  import { MatSnackBar } from '@angular/material/snack-bar';

  import { Router } from '@angular/router';
  import { ActivatedRoute } from '@angular/router';
  import { AccesoService } from './../../services/acceso.service';
import { crearUsuario, UsuarioBase, editarUsuario } from '../../interfaces/usuario';

  import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

  import { Component, EventEmitter, inject, Input, Output, OnInit, } from '@angular/core';
  import { CommonModule } from '@angular/common';

  import {MatFormFieldModule} from '@angular/material/form-field';
  import {MatInputModule} from '@angular/material/input';

  import{MatCardModule} from '@angular/material/card';
  import{MatButtonModule} from '@angular/material/button';

  @Component({
    selector: 'app-registro',
    standalone: true,
    imports: [MatFormFieldModule, MatInputModule,MatButtonModule,MatCardModule,
             ReactiveFormsModule, CommonModule],
    templateUrl: './registro.component.html',
    styleUrl: './registro.component.css'
  })
  export class RegistroComponent implements OnInit{



    modoEditar:boolean=false;

    idUsuario:number | null = null; //se asigna el id del usuario a editar

    form: FormGroup;

    @Input ({required:true})
    titulo!:string;

    //modelo para editar
    @Input()
      modelo?:UsuarioBase;

    @Output ()  //salida del formulario para crear usuarios
      postformulario = new EventEmitter <UsuarioBase>(); 

    
    constructor(
      private formBuild: FormBuilder,
      private accesoService: AccesoService,
      private router: Router,
      private activRoute: ActivatedRoute,//para mostrar mensajes de exito o error
      private snackBar: MatSnackBar
    ){
      this.form = this.formBuild.group({
        nombre: ['', Validators.required],
        correo: ['', [Validators.required, Validators.email]],
        ...(this.modoEditar? {}:{clave:['', Validators.required]}) //si es modo editar no se pide la clave
      });
    }

    ngOnInit(): void {   //metodo para editar usuario
      const id = this.activRoute.snapshot.paramMap.get('id');
      if (id) {
          this.titulo = "Editar Usuario";
          this.accesoService.buscarUsuario(+id).subscribe(editarUsuario =>{
          this.form.patchValue(editarUsuario)
          this.modoEditar = true;
          this.idUsuario = +id;
        });
        }else{
          this.titulo = "Crear Usuario";
      }
    }

    guardarCambios(){
      if (this.form.valid) {
        return
      }
        if (this.modoEditar) {
            this.accesoService.actualizarUsuario(this.idUsuario! , this.form.value).subscribe({
              next: (res) => {
                this.snackBar.open( 'Usuario actualizado con exito! ✔️', 'cerrar', {
                  duration: 3000,
                  panelClass: ['mat-toolbar', 'mat-primary']
                });  
              this.router.navigate(['/usuarios']);

            },
            error:(err)=>{
              alert("Error al actualizar el usuario");
            }
          });
        }
      else{
        this.accesoService.registrarse(this.form.value).subscribe({
          next:(data)=>{
                this.snackBar.open('producto agregado correctamente', '✅', {
                duration: 3000,
                panelClass: ['mat-toolbar', 'mat-primary']
          });
          this.router.navigate(['/usuarios']);
          },
          error:(err)=>{ 
            alert("Error al agregar el usuario");
          }
          });
        }
      }

      volver(){
        this.router.navigate(['/inicio']);
      }
    }
