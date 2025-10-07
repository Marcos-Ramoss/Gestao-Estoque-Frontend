import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, firstValueFrom } from 'rxjs';

export interface LoadingState {
  isLoading: boolean;
  message?: string;
  progress?: number;
}

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingSubject = new BehaviorSubject<LoadingState>({ isLoading: false });
  private loadingCount = 0;

  public loading$ = this.loadingSubject.asObservable();

  constructor() {}

  /**
   * Exibir carregamento
   */
  exibir(mensagem?: string): void {
    this.loadingCount++;
    this.loadingSubject.next({
      isLoading: true,
      message: mensagem || 'Carregando...',
      progress: undefined
    });
  }

  /**
   * Ocultar carregamento
   */
  ocultar(): void {
    this.loadingCount = Math.max(0, this.loadingCount - 1);
    
    if (this.loadingCount === 0) {
      this.loadingSubject.next({ isLoading: false });
    }
  }

  /**
   * Force hide all loading
   */
  forceHide(): void {
    this.loadingCount = 0;
    this.loadingSubject.next({ isLoading: false });
  }

  /**
   * Show loading with progress
   */
  showWithProgress(message: string, progress: number): void {
    this.loadingSubject.next({
      isLoading: true,
      message,
      progress: Math.max(0, Math.min(100, progress))
    });
  }

  /**
   * Update progress
   */
  updateProgress(progress: number): void {
    const currentState = this.loadingSubject.value;
    if (currentState.isLoading) {
      this.loadingSubject.next({
        ...currentState,
        progress: Math.max(0, Math.min(100, progress))
      });
    }
  }

  /**
   * Update message
   */
  updateMessage(message: string): void {
    const currentState = this.loadingSubject.value;
    if (currentState.isLoading) {
      this.loadingSubject.next({
        ...currentState,
        message
      });
    }
  }

  /**
   * Check if loading
   */
  isLoading(): boolean {
    return this.loadingSubject.value.isLoading;
  }

  /**
   * Get current loading state
   */
  getLoadingState(): LoadingState {
    return this.loadingSubject.value;
  }

  /**
   * Execute function with loading
   */
  async executeWithLoading<T>(
    fn: () => Promise<T> | Observable<T>,
    message?: string
  ): Promise<T> {
    this.exibir(message);
    
    try {
      const result = await fn();
      // If result is Observable, convert to Promise
      if (result instanceof Observable) {
        return await firstValueFrom(result);
      }
      return result;
    } finally {
      this.ocultar();
    }
  }

  /**
   * Execute function with loading and progress
   */
  async executeWithProgress<T>(
    fn: (updateProgress: (progress: number) => void) => Promise<T>,
    message: string
  ): Promise<T> {
    this.exibir(message);
    
    try {
      const result = await fn((progress) => this.updateProgress(progress));
      return result;
    } finally {
      this.ocultar();
    }
  }
}
