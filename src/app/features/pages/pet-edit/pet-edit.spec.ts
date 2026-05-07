import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';

import { PetEdit } from './pet-edit';

describe('PetEdit', () => {
  let component: PetEdit;
  let fixture: ComponentFixture<PetEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetEdit],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: () => '0' } } },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PetEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
