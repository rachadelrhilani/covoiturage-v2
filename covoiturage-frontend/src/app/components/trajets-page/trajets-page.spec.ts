import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrajetsPage } from './trajets-page';

describe('TrajetsPage', () => {
  let component: TrajetsPage;
  let fixture: ComponentFixture<TrajetsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrajetsPage],
    }).compileComponents();

    fixture = TestBed.createComponent(TrajetsPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
