import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SondagesListUserComponent } from './sondages-list-user.component';

describe('SondagesListUserComponent', () => {
  let component: SondagesListUserComponent;
  let fixture: ComponentFixture<SondagesListUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SondagesListUserComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SondagesListUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
