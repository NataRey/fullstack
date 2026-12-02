import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { Admin } from './admin';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import {vi} from 'vitest';
import { CrudProductos } from './crud-productos/crud-productos';
import { UserService } from '../../services/user-service';

@Component ({
  selector : 'app-crud-productos',
  template : '',
})
class CrudProductosStub {}

describe('Admin', () => {
  let component: Admin;
  let fixture: ComponentFixture<Admin>;

const FakeServiceMock = {
  getUserById : vi.fn (),
};

const FakeRouterMock = {
  navigate: vi.fn (),
};

  beforeEach(async () => {
    localStorage.clear();
    FakeServiceMock.getUserById.mockReset();
    FakeRouterMock.navigate.mockReset();
    vi.spyOn(console,'log').mockImplementation(()=>{});

    await TestBed.configureTestingModule({
      imports: [Admin],
      providers:[
      {provide:UserService,useValue:FakeServiceMock},
      {provide:Router,useValue:FakeRouterMock}],
      
    }).overrideComponent(Admin,{
      remove:{imports:[CrudProductos]},
      add:{imports:[CrudProductosStub]}
    })
    .compileComponents();

    fixture = TestBed.createComponent(Admin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(()=> {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
    expect(component.adminName()).toBe('Administrador');
    expect(component.adminImage()).toBe('http://localhost:3000/imagenes/usuarios/default-user.svg');
    expect(FakeServiceMock.getUserById).not.toHaveBeenCalled();
  });
});
