import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { LoadingService } from '../services/loading.service';

export const interceptorCarregamento: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);

  // Skip loading for certain requests
  if (devePularCarregamento(req)) {
    return next(req);
  }

  // Show loading
  loadingService.exibir();

  return next(req).pipe(
    finalize(() => {
      // Hide loading when request completes
      loadingService.ocultar();
    })
  );
};

/**
 * Determinar se o carregamento deve ser pulado para esta requisição
 */
function devePularCarregamento(req: any): boolean {
  // Skip loading for background requests or specific endpoints
  const skipEndpoints = [
    '/auth/login',
    '/usuarios/check-email',
    '/produtos/sku'
  ];

  return skipEndpoints.some(endpoint => req.url.includes(endpoint));
}
