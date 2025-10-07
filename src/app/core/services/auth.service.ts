import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { map, tap, catchError, switchMap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse, UsuarioResponse, Role } from '../models';
import { AuthRepository } from '../repositories/auth.repository';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<UsuarioResponse | null>(null);
  private tokenSubject = new BehaviorSubject<string | null>(null);
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);

  public currentUser$ = this.currentUserSubject.asObservable();
  public token$ = this.tokenSubject.asObservable();
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(
    private authRepository: AuthRepository,
    private notificationService: NotificationService
  ) {
    this.inicializarAutenticacao();
  }

  /**
   * Inicializar estado de autenticação a partir do localStorage
   */
  private inicializarAutenticacao(): void {
    const token = this.obterToken();
    const user = this.obterUsuarioAtual();
    
    if (token && user) {
      this.tokenSubject.next(token);
      this.currentUserSubject.next(user);
      this.isAuthenticatedSubject.next(true);
    }
  }

  /**
   * Autenticar usuário com validações de negócio
   */
  autenticar(credenciais: LoginRequest): Observable<LoginResponse> {
    // Validações de negócio
    if (!this.validarCredenciais(credenciais)) {
      return throwError(() => new Error('Credenciais inválidas'));
    }

    return this.authRepository.autenticar(credenciais).pipe(
      tap(response => {
        this.processarRespostaAutenticacao(response);
        this.notificationService.exibirSucesso(
          'Login Realizado',
          `Bem-vindo, ${response.nome}!`
        );
      }),
      catchError(error => {
        this.notificationService.exibirErro(
          'Erro de Login',
          'Email ou senha incorretos. Tente novamente.'
        );
        return throwError(() => error);
      })
    );
  }

  /**
   * Desautenticar usuário com limpeza completa
   */
  desautenticar(): Observable<any> {
    return this.authRepository.desautenticar().pipe(
      tap(() => {
        this.limparAutenticacao();
        this.notificationService.exibirInformacao(
          'Logout Realizado',
          'Você foi desconectado com sucesso.'
        );
      }),
      catchError(() => {
        // Mesmo se falhar no servidor, limpar localmente
        this.limparAutenticacao();
        return of(null);
      })
    );
  }

  /**
   * Validar credenciais de entrada
   */
  private validarCredenciais(credenciais: LoginRequest): boolean {
    if (!credenciais.email || !credenciais.senha) {
      this.notificationService.exibirAviso(
        'Campos Obrigatórios',
        'Email e senha são obrigatórios.'
      );
      return false;
    }

    if (!this.validarEmail(credenciais.email)) {
      this.notificationService.exibirAviso(
        'Email Inválido',
        'Por favor, insira um email válido.'
      );
      return false;
    }

    if (credenciais.senha.length < 6) {
      this.notificationService.exibirAviso(
        'Senha Inválida',
        'A senha deve ter pelo menos 6 caracteres.'
      );
      return false;
    }

    return true;
  }

  /**
   * Validar formato de email
   */
  private validarEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Processar resposta de autenticação
   */
  private processarRespostaAutenticacao(response: LoginResponse): void {
    this.definirToken(response.token);
    this.definirUsuarioAtual({
      id: response.id,
      nome: response.nome,
      email: response.email,
      role: response.role,
      ativo: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    this.isAuthenticatedSubject.next(true);
  }

  /**
   * Limpar dados de autenticação
   */
  private limparAutenticacao(): void {
    this.removerToken();
    this.removerUsuarioAtual();
    this.currentUserSubject.next(null);
    this.tokenSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  /**
   * Verificar se usuário possui role específica
   */
  possuiRole(role: Role): boolean {
    const user = this.obterUsuarioAtual();
    return user?.role === role;
  }

  /**
   * Verificar se usuário possui alguma das roles especificadas
   */
  possuiAlgumaRole(roles: Role[]): boolean {
    const user = this.obterUsuarioAtual();
    return user ? roles.includes(user.role) : false;
  }

  /**
   * Verificar se usuário é administrador
   */
  ehAdministrador(): boolean {
    return this.possuiRole(Role.ADMIN);
  }

  /**
   * Verificar se usuário é vendedor
   */
  ehVendedor(): boolean {
    return this.possuiRole(Role.VENDEDOR);
  }

  /**
   * Verificar se usuário é visualizador
   */
  ehVisualizador(): boolean {
    return this.possuiRole(Role.VISUALIZADOR);
  }

  /**
   * Obter usuário atual
   */
  obterUsuarioAtual(): UsuarioResponse | null {
    const user = localStorage.getItem(environment.jwt.userKey);
    return user ? JSON.parse(user) : null;
  }

  /**
   * Obter token atual
   */
  obterToken(): string | null {
    return localStorage.getItem(environment.jwt.tokenKey);
  }

  /**
   * Definir usuário atual
   */
  private definirUsuarioAtual(user: UsuarioResponse): void {
    localStorage.setItem(environment.jwt.userKey, JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  /**
   * Definir token
   */
  private definirToken(token: string): void {
    localStorage.setItem(environment.jwt.tokenKey, token);
    this.tokenSubject.next(token);
  }

  /**
   * Remover usuário atual
   */
  private removerUsuarioAtual(): void {
    localStorage.removeItem(environment.jwt.userKey);
  }

  /**
   * Remover token
   */
  private removerToken(): void {
    localStorage.removeItem(environment.jwt.tokenKey);
  }

  /**
   * Verificar se usuário está autenticado
   */
  estaAutenticado(): boolean {
    const token = this.obterToken();
    const user = this.obterUsuarioAtual();
    return !!(token && user);
  }

  /**
   * Atualizar dados do usuário
   */
  atualizarDadosUsuario(): Observable<UsuarioResponse> {
    const currentUser = this.obterUsuarioAtual();
    if (!currentUser) {
      return throwError(() => new Error('Usuário não autenticado'));
    }

    // Aqui você pode chamar um endpoint para buscar dados atualizados
    // Por enquanto, retorna os dados atuais
    return of(currentUser).pipe(
      tap(user => {
        this.definirUsuarioAtual(user);
      })
    );
  }

  /**
   * Obter ID do usuário
   */
  obterIdUsuario(): number | null {
    const user = this.obterUsuarioAtual();
    return user?.id || null;
  }

  /**
   * Obter nome do usuário
   */
  obterNomeUsuario(): string | null {
    const user = this.obterUsuarioAtual();
    return user?.nome || null;
  }

  /**
   * Obter email do usuário
   */
  obterEmailUsuario(): string | null {
    const user = this.obterUsuarioAtual();
    return user?.email || null;
  }

  /**
   * Obter role do usuário
   */
  obterRoleUsuario(): Role | null {
    const user = this.obterUsuarioAtual();
    return user?.role || null;
  }

  /**
   * Verificar se pode acessar rota baseada em role
   */
  podeAcessarRota(roleRequerida: Role): boolean {
    const userRole = this.obterRoleUsuario();
    if (!userRole) return false;
    
    // Admin pode acessar tudo
    if (userRole === Role.ADMIN) return true;
    
    // Verificar role específica
    return userRole === roleRequerida;
  }

  /**
   * Verificar se pode acessar múltiplas rotas
   */
  podeAcessarAlgumaRota(rolesRequeridas: Role[]): boolean {
    const userRole = this.obterRoleUsuario();
    if (!userRole) return false;
    
    // Admin pode acessar tudo
    if (userRole === Role.ADMIN) return true;
    
    // Verificar se possui alguma das roles
    return rolesRequeridas.includes(userRole);
  }
}