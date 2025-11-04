import { Router } from '@angular/router';
import { AccesoService } from './../../services/acceso.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

import { Component, inject } from '@angular/core';
import { login } from '../../interfaces/login';
import { CommonModule } from '@angular/common';

import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';

import{MatCardModule} from '@angular/material/card';
import{MatButtonModule} from '@angular/material/button';
import { MatIcon, MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatButtonModule, MatInputModule,MatIconModule, MatCardModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  private AccesoService = inject(AccesoService);
  private router = inject(Router);
  public formBuild= inject(FormBuilder);

  hide = true;

  public formLogin: FormGroup= this.formBuild.group({
    correo:['', Validators.required],
    clave:['', Validators.required]
  }) 

  iniciarSesion(){
    console.log("boton cliqueado")
    if(this.formLogin.invalid) {
      console.warn("formulario invalido")
      return;
    }
    const objeto:login= {
      correo: this.formLogin.value.correo,
      clave: this.formLogin.value.clave
    }


    this.AccesoService.login(objeto).subscribe({
      next:(data)=>{
        if(data.isSuccess){
          localStorage.setItem("token", data.token);
          localStorage.setItem("nombreUsuario", data.nombre);
          this.router.navigate(['inicio'])
        }else{
          alert("Los Datos son incorrectos ❌");
        }
      },error: (error)=>{
        console.log(error.message);
      }
    })
  }

}
