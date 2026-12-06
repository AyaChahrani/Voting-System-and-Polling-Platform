import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListsondageUserComponent } from './listsondage-user.component';

describe('ListsondageUserComponent', () => {
  let component: ListsondageUserComponent;
  let fixture: ComponentFixture<ListsondageUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListsondageUserComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListsondageUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
