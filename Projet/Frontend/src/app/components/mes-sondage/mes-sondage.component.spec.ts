import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MesSondageComponent } from './mes-sondage.component';

describe('MesSondageComponent', () => {
  let component: MesSondageComponent;
  let fixture: ComponentFixture<MesSondageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MesSondageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MesSondageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
