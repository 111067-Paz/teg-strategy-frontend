import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartidaHeaderComponent } from './partida-header.component';

describe('PartidaHeaderComponent', () => {
  let component: PartidaHeaderComponent;
  let fixture: ComponentFixture<PartidaHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartidaHeaderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PartidaHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
