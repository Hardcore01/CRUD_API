import { UsuarioBase } from './../../interfaces/usuario';
import { ProductoService } from './../../services/producto.service';
import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet, Router } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';

declare var bootstrap : any;

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [RouterLink, MatIconModule],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent implements OnInit{


  constructor(private router: Router){

  }

  nombreUsuario : string | null='';

  collapseNavbar() {
    const navbar = document.getElementById('navbarNavDropdown');
    if (navbar && navbar.classList.contains('show')) {
      const bsCollapse = new bootstrap.Collapse(navbar, {
        toggle: true
      });
      bsCollapse.hide();
    }
  }

  logout() {
  // Limpia tokens o sessionStorage/localStorage
  localStorage.removeItem('token');  // o cualquier clave donde guardes tu token
  sessionStorage.clear();

  // Colapsa el navbar si está abierto
  this.collapseNavbar();

  // Redirige al login
  this.router.navigate(['']).then(() => {
    // Opcional: para evitar cache del navegador
    window.location.reload(); // fuerza recarga para limpiar historial de caché
  });

  }

  ngOnInit():void{
    this.nombreUsuario = localStorage.getItem('nombreUsuario');
    console.log(this.nombreUsuario)
  }
  
}
