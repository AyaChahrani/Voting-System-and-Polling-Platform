import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListSondageComponent } from './list-sondage.component';

describe('ListSondageComponent', () => {
  let component: ListSondageComponent;
  let fixture: ComponentFixture<ListSondageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListSondageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListSondageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
