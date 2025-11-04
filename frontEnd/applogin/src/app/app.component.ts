import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, Event, NavigationEnd, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { NavBarComponent } from "./pages/nav-bar/nav-bar.component";


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavBarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'applogin';

  mostrarNavBar=true;

  constructor(public router: Router){
     this.router.events.subscribe((event: Event) => {
    if (event instanceof NavigationEnd) {
      const rutasSinNav = ['/', ''];
      const url = event.urlAfterRedirects.split('?')[0].replace(/\/+$/, '');
      console.log('Ruta detectada:', url);
      this.mostrarNavBar = !rutasSinNav.includes(url);
    }
    /*
    this.router.events.subscribe((event) => {
    console.log('Evento del router:', event);
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd)=>{
      const rutasSinNav =['/login'];
       const url = event.urlAfterRedirects.split('?')[0].replace(/\/+$/, '');
       console.log("ruta", url);
      this.mostrarNavBar = !rutasSinNav.includes(event.urlAfterRedirects);
*/
    });
  }

}
