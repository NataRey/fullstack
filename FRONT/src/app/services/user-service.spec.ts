import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import { UserService } from './user-service';
import { ServerResponse } from '../interfaces/user';


describe('UserService', ()=>{
    let service: UserService;
    let httpMock: HttpTestingController;

    beforeEach(()=>{
        TestBed.configureTestingModule({
            providers:[
                provideHttpClient(),
                provideHttpClientTesting(),
            ],
        });
        service = TestBed.inject(UserService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(()=>{
        httpMock.verify();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    // prueba 2 
    it('deberia registrar un usuario enviando FormData por POST', ()=>{
        const formData = new FormData();
        formData.append('name', 'Ana');
        formData.append('email', 'ana@gmail.com');
        formData.append('rol', 'user');

        const mockRespuesta :ServerResponse ={
            result: 'bien',
            message: 'Ususario creado correctamente',
            data: {
                _id:'101',
                name: 'Ana',
                email:'ana@gmail.com',
                imagen:'ana.jpg',
                rol:'user',
            },
        };
        let resultado: ServerResponse | undefined;

        service.registerUser(formData).subscribe((resp)=>{
            resultado = resp;
        });

        const req = httpMock.expectOne('http://localhost:3000/users');
        expect(req.request.method).toBe('POST');
        expect(req.request.body instanceof FormData).toBe(true);
        expect(req.request.body.get('email')).toBe('ana@gmail.com');

        req.flush(mockRespuesta);
        expect(resultado).toEqual(mockRespuesta);
    });

    //prueba 3
    it('debería obtener un usuario por su ID (GET)', () => {
    const mockRespuesta: ServerResponse = {
      result: 'bien',
      message: 'Usuario encontrado',
      data: {
        _id: '101',
        name: 'Ana',
        email: 'ana@correo.com',
        imagen: 'ana.jpg',
        rol: 'user',
      },
    };

    let resultado: ServerResponse | undefined;

    service.getUserById('101').subscribe((resp) => {
      resultado = resp;
    });

    const req = httpMock.expectOne('http://localhost:3000/users/101');
    expect(req.request.method).toBe('GET');

    req.flush(mockRespuesta);

    expect(resultado).toEqual(mockRespuesta);
    expect(resultado?.data.name).toBe('Ana');
  });
});
