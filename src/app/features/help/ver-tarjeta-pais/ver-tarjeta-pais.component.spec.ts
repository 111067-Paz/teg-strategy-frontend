import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerTarjetaPaisComponent } from './ver-tarjeta-pais.component';

describe('VerTarjetaPaisComponent', () => {
  let component: VerTarjetaPaisComponent;
  let fixture: ComponentFixture<VerTarjetaPaisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerTarjetaPaisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerTarjetaPaisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
