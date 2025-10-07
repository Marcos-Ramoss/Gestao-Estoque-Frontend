import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  timestamp: Date;
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration: number;
  timestamp: Date;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationsSubject = new BehaviorSubject<Notification[]>([]);
  private toastSubject = new BehaviorSubject<ToastNotification[]>([]);

  public notifications$ = this.notificationsSubject.asObservable();
  public toasts$ = this.toastSubject.asObservable();

  private defaultDuration = 5000; // 5 seconds

  constructor() {}

  /**
   * Exibir notificação de sucesso
   */
  exibirSucesso(titulo: string, mensagem: string, duracao?: number): void {
    this.adicionarNotificacao('success', titulo, mensagem, duracao);
  }

  /**
   * Exibir notificação de erro
   */
  exibirErro(titulo: string, mensagem: string, duracao?: number): void {
    this.adicionarNotificacao('error', titulo, mensagem, duracao || 8000); // Longer duration for errors
  }

  /**
   * Exibir notificação de aviso
   */
  exibirAviso(titulo: string, mensagem: string, duracao?: number): void {
    this.adicionarNotificacao('warning', titulo, mensagem, duracao);
  }

  /**
   * Exibir notificação de informação
   */
  exibirInformacao(titulo: string, mensagem: string, duracao?: number): void {
    this.adicionarNotificacao('info', titulo, mensagem, duracao);
  }

  /**
   * Adicionar notificação à lista
   */
  private adicionarNotificacao(type: Notification['type'], title: string, message: string, duration?: number): void {
    const id = this.generateId();
    const notification: Notification = {
      id,
      type,
      title,
      message,
      duration: duration || this.defaultDuration,
      timestamp: new Date()
    };

    const currentNotifications = this.notificationsSubject.value;
    this.notificationsSubject.next([...currentNotifications, notification]);

    // Auto remove notification after duration
    if (notification.duration && notification.duration > 0) {
      setTimeout(() => {
        this.removeNotification(id);
      }, notification.duration);
    }
  }

  /**
   * Show toast notification
   */
  showToast(type: ToastNotification['type'], title: string, message: string, duration?: number): void {
    const id = this.generateId();
    const toast: ToastNotification = {
      id,
      type,
      title,
      message,
      duration: duration || this.defaultDuration,
      timestamp: new Date()
    };

    const currentToasts = this.toastSubject.value;
    this.toastSubject.next([...currentToasts, toast]);

    // Auto remove toast after duration
    setTimeout(() => {
      this.removeToast(id);
    }, toast.duration);
  }

  /**
   * Remove notification by ID
   */
  removeNotification(id: string): void {
    const currentNotifications = this.notificationsSubject.value;
    const filteredNotifications = currentNotifications.filter(n => n.id !== id);
    this.notificationsSubject.next(filteredNotifications);
  }

  /**
   * Remove toast by ID
   */
  removeToast(id: string): void {
    const currentToasts = this.toastSubject.value;
    const filteredToasts = currentToasts.filter(t => t.id !== id);
    this.toastSubject.next(filteredToasts);
  }

  /**
   * Clear all notifications
   */
  clearAllNotifications(): void {
    this.notificationsSubject.next([]);
  }

  /**
   * Clear all toasts
   */
  clearAllToasts(): void {
    this.toastSubject.next([]);
  }

  /**
   * Get current notifications
   */
  getNotifications(): Notification[] {
    return this.notificationsSubject.value;
  }

  /**
   * Get current toasts
   */
  getToasts(): ToastNotification[] {
    return this.toastSubject.value;
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  /**
   * Show success toast
   */
  successToast(title: string, message: string, duration?: number): void {
    this.showToast('success', title, message, duration);
  }

  /**
   * Show error toast
   */
  errorToast(title: string, message: string, duration?: number): void {
    this.showToast('error', title, message, duration || 8000);
  }

  /**
   * Show warning toast
   */
  warningToast(title: string, message: string, duration?: number): void {
    this.showToast('warning', title, message, duration);
  }

  /**
   * Show info toast
   */
  infoToast(title: string, message: string, duration?: number): void {
    this.showToast('info', title, message, duration);
  }

  /**
   * Show confirmation dialog
   */
  confirm(title: string, message: string): Promise<boolean> {
    return new Promise((resolve) => {
      const result = confirm(`${title}\n\n${message}`);
      resolve(result);
    });
  }

  /**
   * Exibir notificação de erro da API
   */
  exibirErroApi(error: any, mensagemPadrao?: string): void {
    const message = error?.message || mensagemPadrao || 'Ocorreu um erro inesperado';
    this.exibirErro('Erro', message);
  }

  /**
   * Exibir mensagem de sucesso para operações CRUD
   */
  exibirSucessoCrud(operacao: 'created' | 'updated' | 'deleted', entidade: string): void {
    const messages = {
      created: `${entidade} criado com sucesso!`,
      updated: `${entidade} atualizado com sucesso!`,
      deleted: `${entidade} excluído com sucesso!`
    };
    
    this.exibirSucesso('Sucesso', messages[operacao]);
  }

  /**
   * Exibir notificação de carregamento
   */
  exibirCarregamento(mensagem: string = 'Carregando...'): string {
    const id = this.generateId();
    this.exibirInformacao('Carregando', mensagem, 0); // 0 = no auto remove
    return id;
  }

  /**
   * Ocultar notificação de carregamento
   */
  ocultarCarregamento(id: string): void {
    this.removeNotification(id);
  }
}
