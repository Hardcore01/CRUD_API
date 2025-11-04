
import { inject } from '@angular/core';
import { CanActivateFn, Router, NavigationEnd } from '@angular/router';
import { AccesoService } from '../services/acceso.service';

import { catchError, map } from 'rxjs/operators';
import { of } from 'rxjs';

export const authoGuard: CanActivateFn = (route, state) => {

  debugger;
  const token = localStorage.getItem("token")||"";
  const router = inject(Router);

  const accesoService = inject(AccesoService);

  if (token!="") {
    return accesoService.validarToken(token).pipe(
      map(data =>{
        if(data.isSuccess){
          return true
        }else{
          router.navigate(['']);
          return false;
        }
      }),
      catchError(error=>{
        router.navigate([""]);
          return of(false);
      })
    )
  }else{
    //router.navigateByUrl("");  una de las maneras
    //return false;

    //metodo de arbol, se puede añadir varias direccines
    const url = router.createUrlTree([""])
    return url;
  }
};
