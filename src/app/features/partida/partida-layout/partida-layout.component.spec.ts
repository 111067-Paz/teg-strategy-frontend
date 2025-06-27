import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartidaLayoutComponent } from './partida-layout.component';

describe('PartidaLayoutComponent', () => {
  let component: PartidaLayoutComponent;
  let fixture: ComponentFixture<PartidaLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartidaLayoutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PartidaLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
