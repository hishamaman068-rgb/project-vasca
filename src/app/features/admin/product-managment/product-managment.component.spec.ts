import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { ProductManagmentComponent } from './product-managment.component';

describe('ProductManagementComponent', () => {

  let component: ProductManagmentComponent;
  let fixture: ComponentFixture<ProductManagmentComponent>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      declarations: [ProductManagmentComponent],
      imports: [
        FormsModule,
        CommonModule
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductManagmentComponent);

    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});