import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateSondageUserComponent } from './create-sondage-user.component';

describe('CreateSondageUserComponent', () => {
  let component: CreateSondageUserComponent;
  let fixture: ComponentFixture<CreateSondageUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateSondageUserComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateSondageUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
