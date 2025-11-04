import { LoginComponent } from './pages/login/login.component';
import { Routes } from '@angular/router';
import { RegistroComponent } from './pages/registro/registro.component';
import { InicioComponent } from './pages/inicio/inicio.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { authoGuard } from './custom/autho.guard';
import { FormProductoComponent } from './pages/form-producto/form-producto.component';
import { UsuariosComponent } from './pages/usuarios/usuarios.component';
import { ProductoBuscarComponent } from './pages/producto-buscar/producto-buscar.component';
import { UsuariasBuscarComponent } from './pages/usuarias-buscar/usuarias-buscar.component';

export const routes: Routes = [
    {path: "", component:LoginComponent},
    {path:"inicio", component:InicioComponent, canActivate:[authoGuard]},
    {path:"productos", component:ProductosComponent, canActivate:[authoGuard]},
    {path:"formulario", component:FormProductoComponent, canActivate:[authoGuard]},//para craer un producto 
    {path:"formulario/:id", component:FormProductoComponent, canActivate:[authoGuard]},//para editar producto
    {path:"usuarios", component:UsuariosComponent, canActivate:[authoGuard]}, //
    {path:"registro", component:RegistroComponent,  canActivate:[authoGuard]},//crear usuario
    {path:"registro/:id", component:RegistroComponent, canActivate:[authoGuard]}, //editar usuarios
    {path:"buscarUsuarios", component:UsuariasBuscarComponent, canActivate:[authoGuard]},
    {path:"buacarProducto", component:ProductoBuscarComponent, canActivate:[authoGuard]}

];
