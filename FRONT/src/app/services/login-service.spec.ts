import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import { LoginService } from './login-service';
import { Credential } from '../interfaces/credential';

describe('LoginService', ()=>{
    let service: LoginService;
    let httpMock: HttpTestingController;

    beforeEach(()=>{
        TestBed.configureTestingModule({
            providers:[
                provideHttpClient(),
                provideHttpClientTesting(),
            ],
        });

        service = TestBed.inject(LoginService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(()=>{
        httpMock.verify();
    });

    //prueba 1 smoke test
    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    //prueba2 POST
    it('deberia enviar las credenciales por POST y devolver el token', ()=>{
        const mockCredenciales: Credential ={
            username: 'profe',
            password: '123456',
        };
        const mockRespuesta = { token: 'token-de-prueba-123'};
        let resultado: any;

        service.login(mockCredenciales).subscribe((resp)=>{
            resultado = resp;
        });

        const req = httpMock.expectOne('http://localhost:3000/inicio-sesion');
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual(mockCredenciales);
        req.flush(mockRespuesta);
        expect(resultado).toEqual(mockRespuesta);
    });

    // prueba 3 jwt

    it('deberia decodificar un token JWT y devolver los datos del usuario', ()=>{
        const header = btoa(JSON.stringify({alg:'HS256', typ: 'JWT'}));
        const payload = btoa(JSON.stringify({ id:'123', username:'profe'}));
        const tokenFalso = `${header}.${payload}.firma-falsa`;
        const datosDecodificados = service.decodeToken(tokenFalso);
        expect(datosDecodificados).toEqual({id:'123', username:'profe'});
    });
});