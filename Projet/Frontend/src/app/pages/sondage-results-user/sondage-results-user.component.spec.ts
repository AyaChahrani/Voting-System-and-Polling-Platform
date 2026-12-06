import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SondageResultsUserComponent } from './sondage-results-user.component';

describe('SondageResultsUserComponent', () => {
  let component: SondageResultsUserComponent;
  let fixture: ComponentFixture<SondageResultsUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SondageResultsUserComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SondageResultsUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
