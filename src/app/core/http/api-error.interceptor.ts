import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, retry, throwError, timer } from 'rxjs';

const MAX_RETRIES = 2;
const BASE_DELAY_MS = 300;

/** Un fallo es reintentable si no hubo respuesta (status 0) o fue un error 5xx. */
export function isRetryable(error: unknown): boolean {
  return error instanceof HttpErrorResponse && (error.status === 0 || error.status >= 500);
}

export function toUserMessage(error: HttpErrorResponse): string {
  if (error.status === 0) return 'No se pudo conectar con el servidor.';
  const apiMessage = (error.error as { message?: string } | null)?.message;
  return apiMessage ?? `Error ${error.status} del servidor.`;
}

/**
 * Reintenta solo las peticiones GET con backoff exponencial y convierte
 * cualquier HttpErrorResponse en un Error con un mensaje legible.
 */
export const apiErrorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    retry({
      count: MAX_RETRIES,
      delay: (error, attempt) =>
        req.method === 'GET' && isRetryable(error)
          ? timer(BASE_DELAY_MS * 2 ** (attempt - 1))
          : throwError(() => error),
    }),
    catchError((error: HttpErrorResponse) => throwError(() => new Error(toUserMessage(error)))),
  );
