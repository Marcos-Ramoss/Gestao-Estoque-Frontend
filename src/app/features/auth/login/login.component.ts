import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

// PrimeNG Components
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DividerModule } from 'primeng/divider';
import { MessageModule } from 'primeng/message';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { RippleModule } from 'primeng/ripple';
import { TooltipModule } from 'primeng/tooltip';

// Services
import { AuthService } from '../../../core/services/auth.service';
import { LoadingService } from '../../../core/services/loading.service';
import { NotificationService } from '../../../core/services/notification.service';
import { LoginRequest } from '../../../core/models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CardModule,
    InputTextModule,
    PasswordModule,
    ButtonModule,
    CheckboxModule,
    DividerModule,
    MessageModule,
    ProgressSpinnerModule,
    RippleModule,
    TooltipModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  carregando = false;
  mostrarSenha = false;
  environment = environment;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private loadingService: LoadingService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.inicializarFormulario();
    this.verificarAutenticacao();
  }

  /**
   * Inicializar formulário de login
   */
  private inicializarFormulario(): void {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]],
      lembrarMe: [false]
    });
  }

  /**
   * Verificar se usuário já está autenticado
   */
  private verificarAutenticacao(): void {
    if (this.authService.estaAutenticado()) {
      this.router.navigate(['/dashboard']);
    }
  }

  /**
   * Executar login
   */
  executarLogin(): void {
    if (this.loginForm.invalid) {
      this.marcarCamposComoTocados();
      this.notificationService.exibirAviso(
        'Formulário Inválido',
        'Por favor, preencha todos os campos corretamente.'
      );
      return;
    }

    this.carregando = true;
    const credenciais: LoginRequest = this.loginForm.value;

    this.authService.autenticar(credenciais)
      .pipe(
        finalize(() => {
          this.carregando = false;
        })
      )
      .subscribe({
        next: (response) => {
          this.processarLoginSucesso(response);
        },
        error: (error) => {
          this.processarErroLogin(error);
        }
      });
  }

  /**
   * Processar sucesso do login
   */
  private processarLoginSucesso(response: any): void {
    // Redirecionar baseado na role do usuário
    this.redirecionarPorRole(response.role);
  }

  /**
   * Redirecionar baseado na role
   */
  private redirecionarPorRole(role: string): void {
    switch (role) {
      case 'ADMIN':
        this.router.navigate(['/dashboard']);
        break;
      case 'VENDEDOR':
        this.router.navigate(['/vendas']);
        break;
      case 'VISUALIZADOR':
        this.router.navigate(['/dashboard']);
        break;
      default:
        this.router.navigate(['/dashboard']);
    }
  }

  /**
   * Processar erro do login
   */
  private processarErroLogin(error: any): void {
    console.error('Erro no login:', error);
    // O erro já é tratado no AuthService
  }

  /**
   * Marcar todos os campos como tocados para mostrar validações
   */
  private marcarCamposComoTocados(): void {
    Object.keys(this.loginForm.controls).forEach(campo => {
      this.loginForm.get(campo)?.markAsTouched();
    });
  }

  /**
   * Alternar visibilidade da senha
   */
  alternarVisibilidadeSenha(): void {
    this.mostrarSenha = !this.mostrarSenha;
  }

  /**
   * Verificar se campo tem erro
   */
  temErro(campo: string): boolean {
    const control = this.loginForm.get(campo);
    return !!(control && control.invalid && control.touched);
  }

  /**
   * Obter mensagem de erro do campo
   */
  obterMensagemErro(campo: string): string {
    const control = this.loginForm.get(campo);
    
    if (!control || !control.errors || !control.touched) {
      return '';
    }

    if (control.errors['required']) {
      return `${this.obterLabelCampo(campo)} é obrigatório`;
    }

    if (control.errors['email']) {
      return 'Email inválido';
    }

    if (control.errors['minlength']) {
      return `${this.obterLabelCampo(campo)} deve ter pelo menos ${control.errors['minlength'].requiredLength} caracteres`;
    }

    return 'Campo inválido';
  }

  /**
   * Obter label do campo
   */
  private obterLabelCampo(campo: string): string {
    const labels: { [key: string]: string } = {
      email: 'Email',
      senha: 'Senha'
    };
    return labels[campo] || campo;
  }

  /**
   * Verificar se formulário está válido
   */
  formularioValido(): boolean {
    return this.loginForm.valid && !this.carregando;
  }

  /**
   * Obter credenciais padrão para desenvolvimento
   */
  usarCredenciaisPadrao(): void {
    this.loginForm.patchValue({
      email: 'admin@controleestoque.com',
      senha: 'admin123'
    });
  }
}
