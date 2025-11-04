import { ProductoService } from './../../services/producto.service';
import { crearProducto, producto } from './../../interfaces/producto';

import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable } from 'rxjs';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-form-producto',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatSelectModule, 
           MatFormFieldModule, MatOptionModule, MatInputModule, MatButtonModule, 
           RouterLink],
  templateUrl: './form-producto.component.html',
  styleUrl: './form-producto.component.css'
})
export class FormProductoComponent implements OnInit{



  modoEdicion:boolean = false;
  idProducto: number | null = null; //para editar un producto, se le asigna el id del producto a editar
  //inicializa el formulario

  form: FormGroup;

  @Input({required:true})
  titulo!:string;

  //modelo para editar
  @Input()
  modelo?:producto;

  //salida del formulario para la craacion de productos
  @Output()
  postFormulario = new EventEmitter<crearProducto>();


  constructor(
    private FormBuilder: FormBuilder,
    private ProductoService: ProductoService,
    private router: Router,
    private activRoute: ActivatedRoute,//para mostrar mensajes de exito o error
    private matsnackBar: MatSnackBar 
  ){
    this.form = this.FormBuilder.group({
      nombre: ["", Validators.required],
      marca: ["", Validators.required],
      precio: [0, Validators.required]
    });
  }

  
  ngOnInit(): void {
    const id = this.activRoute.snapshot.paramMap.get('id'); //obtiene el id del producto a editar desde la url
    if (id) {
        this.titulo = "Editar Producto";
        this.ProductoService.buscarProducto(+id).subscribe(producto =>{
        this.form.patchValue(producto)
        this.modoEdicion = true; //indica que se esta editando un producto
        this.idProducto = +id; //asigna el id del producto a editar
      });
    
      }else{
        this.titulo = "Agregar Producto";
        
      }
  }

  guardarCambio(){
    if (this.form.valid) {
      if(this.modoEdicion){ //logica para editar un producto
        this.ProductoService.actualizarProducto(this.idProducto!, this.form.value).subscribe({
          next:(res)=>{
            this.matsnackBar.open('producto actualizar correctamente', '✅', { 
              duration: 3000,
              panelClass: ['mat-toolbar', 'mat-primary']
            });  
            this.router.navigate(['/productos']);
          },
          error:(err)=>{
            alert("Error al actualizar el producto");
          }
        });
      }else{ //logica para agregar un producto 
        this.ProductoService.agregarProducto(this.form.value).subscribe({
          next:(res)=>{
            this.matsnackBar.open('producto agregado correctamente', '✅', {
              duration: 3000,
              panelClass: ['mat-toolbar', 'mat-primary']
            });
            this.router.navigate(['/productos']);
          },
          error:(err)=>{
            alert("Error al agregar el producto");
          } 
        });  
      }
    }
  }

}
