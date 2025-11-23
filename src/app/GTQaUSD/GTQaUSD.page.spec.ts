import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { GTQaUSD } from './GTQaUSD.page';

describe('GTQaUSD', () => {
  let component: GTQaUSD;
  let fixture: ComponentFixture<GTQaUSD>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IonicModule.forRoot(), GTQaUSD],
    }).compileComponents();

    fixture = TestBed.createComponent(GTQaUSD);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
