import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

// PrimeNG Components
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';

// Services
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    ButtonModule,
    DividerModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  /**
   * Executar logout do usuário
   */
  fazerLogout(): void {
    this.authService.desautenticar().subscribe(() => {
      this.router.navigate(['/auth/login']);
    });
  }

  /**
   * Obter informações do usuário atual
   */
  obterInformacoesUsuario() {
    return {
      nome: this.authService.obterNomeUsuario(),
      email: this.authService.obterEmailUsuario(),
      role: this.authService.obterRoleUsuario()
    };
  }
}
