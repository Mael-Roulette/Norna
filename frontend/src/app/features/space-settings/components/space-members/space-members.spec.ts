import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpaceMembers } from './space-members';

describe('SpaceMembers', () => {
  let component: SpaceMembers;
  let fixture: ComponentFixture<SpaceMembers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpaceMembers],
    }).compileComponents();

    fixture = TestBed.createComponent(SpaceMembers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
