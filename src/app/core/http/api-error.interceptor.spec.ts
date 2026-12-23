import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { apiErrorInterceptor } from './api-error.interceptor';

describe('apiErrorInterceptor', () => {
  let http: HttpClient;
  let controller: HttpTestingController;

  beforeEach(() => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([apiErrorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    controller = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    controller.verify();
    vi.useRealTimers();
  });

  it('no reintenta los errores 4xx y devuelve el mensaje de la API', () => {
    let message = '';
    http.get('/api/v1/players').subscribe({ error: (e: Error) => (message = e.message) });

    controller.expectOne('/api/v1/players').flush({ message: 'No encontrado' }, { status: 404, statusText: 'Not Found' });

    expect(message).toBe('No encontrado');
  });

  it('reintenta un GET con error 500 y termina con éxito', async () => {
    let result: unknown;
    http.get('/api/v1/players').subscribe((r) => (result = r));

    controller.expectOne('/api/v1/players').flush(null, { status: 500, statusText: 'Server Error' });
    await vi.advanceTimersByTimeAsync(300);
    controller.expectOne('/api/v1/players').flush({ data: [] });

    expect(result).toEqual({ data: [] });
  });

  it('no reintenta peticiones que no son GET', () => {
    let message = '';
    http.post('/api/v1/players', {}).subscribe({ error: (e: Error) => (message = e.message) });

    controller.expectOne('/api/v1/players').flush(null, { status: 500, statusText: 'Server Error' });

    expect(message).toBe('Error 500 del servidor.');
  });
});
