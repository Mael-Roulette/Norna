import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RenameSpaceForm } from './rename-space-form';

describe('RenameSpaceForm', () => {
  let component: RenameSpaceForm;
  let fixture: ComponentFixture<RenameSpaceForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RenameSpaceForm],
    }).compileComponents();

    fixture = TestBed.createComponent(RenameSpaceForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
