import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree, ActivatedRouteSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';
import { Role } from '../models';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router,
    private notificationService: NotificationService
  ) {}

  canActivate(route: ActivatedRouteSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const expectedRole = route.data['expectedRole'] as Role;
    
    if (!expectedRole) {
      return true; // No role required
    }

    return this.authService.currentUser$.pipe(
      map(user => {
        if (!user) {
          return this.router.createUrlTree(['/auth/login']);
        }

        // Check if user has required role
        if (user.role === expectedRole || user.role === Role.ADMIN) {
          return true;
        } else {
          // Redirect to dashboard if user doesn't have required role
          this.notificationService.exibirErro(
            'Acesso Negado',
            'Você não tem permissão para acessar esta página.'
          );
          return this.router.createUrlTree(['/dashboard']);
        }
      })
    );
  }
}
