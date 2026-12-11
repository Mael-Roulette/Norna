import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpaceSettings } from './space-settings';

describe('SpaceSettings', () => {
  let component: SpaceSettings;
  let fixture: ComponentFixture<SpaceSettings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpaceSettings],
    }).compileComponents();

    fixture = TestBed.createComponent(SpaceSettings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
