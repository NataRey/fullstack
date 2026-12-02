import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { ProductosService } from '../../../services/productos-service';
import { Productos } from '../../../interfaces/productos';
import { CrudProductos } from './crud-productos';


describe('CrudProductos', () => {
  let component: CrudProductos;
  let fixture: ComponentFixture<CrudProductos>;
  const mockProductos: Productos []=[{
    _id: '1',
    modelo:'vaso',
    descripcion:'vaso sin oreja',
    precio:20000,
    color:'azul',
    categoria: 'vasos',
    imagen:'vaso.jpg'
  }];

  const productosServiceMock = {
    getAll: vi.fn(),
    getByCategoria: vi.fn(),
    crear: vi.fn(),
    actualizar: vi.fn(),
    delete: vi.fn()
  }

  let alertSpy: ReturnType<typeof vi.spyOn>;
  let confirmSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    productosServiceMock.getAll.mockReset();
    productosServiceMock.getByCategoria.mockReset();
    productosServiceMock.crear.mockReset();
    productosServiceMock.actualizar.mockReset();
    productosServiceMock.delete.mockReset();
    productosServiceMock.getAll.mockReturnValue(of(mockProductos));
    
    alertSpy = vi.spyOn(window,'alert').mockImplementation(()=>{});
    confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(true);

    await TestBed.configureTestingModule({
      imports: [CrudProductos],
      providers: [{provide:ProductosService,useValue:productosServiceMock}]
    }).compileComponents();

    fixture = TestBed.createComponent(CrudProductos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(()=>{
    vi.restoreAllMocks();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  //Smok test para cargar los productos y mostrar en la tabla HTML

  it('Cargar productos al iniciar y mostrarlos en la tabla', ()=>{
    fixture.detectChanges();
    expect(productosServiceMock.getAll).toHaveBeenCalledTimes(1);
    expect(component.productos().length).toBe(1);
    const html = fixture.nativeElement as HTMLElement;
    const filas = html.querySelectorAll('tbody tr');
    expect(filas.length).toBe(1);
    expect(html.textContent).toContain('vaso');
  });

});
