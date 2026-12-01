import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import { ProductosService } from './productos-service';

describe('ProductosService', () => {
  let service: ProductosService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
        providers:[
            provideHttpClient(),
            provideHttpClientTesting(),
        ]
    });
        service = TestBed.inject(ProductosService);
        httpMock =TestBed.inject( HttpTestingController);
  });
  

  afterEach(()=>{
    httpMock.verify();
  });

  //prueba 1 smoke test
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  //prueba 2 smoke test obtener productos 
   //ARRANGE
   it('deberia obtener todos los productos y extraer resp.data (GET)', ()=>{
    const mockRespuestaApi={
        data:[
            {_id: '1', nombre: 'Producto 1'},
            {_id: '2', nombre: 'Producto 2'},
        ],
    };
    
    let resultado: any;
    
    //ACT
    service.getAll().subscribe((productos)=>{
        resultado = productos;
    });
    const req = httpMock.expectOne('http://localhost:3000/products');

    //ASSERT
    expect(req.request.method).toBe('GET');
    req.flush(mockRespuestaApi);
    expect(resultado.length).toBe(2);
    expect(resultado).toEqual(mockRespuestaApi.data);
   });

   //PRUEBA 3 ELIMINAR PRODUCTOS

   it('deberia eliminar un productos por ID (DELETE)', ()=>{
    const mockRespuesta = {mensaje: 'Producto eliminado'};
    let resultado: any;

    service.delete('123').subscribe((resp)=>{
        resultado= resp;
    });

    const req = httpMock.expectOne('http://localhost:3000/products/123');
    expect(req.request.method).toBe('DELETE');

    req.flush(mockRespuesta);
    expect(resultado).toEqual(mockRespuesta);

   });
});