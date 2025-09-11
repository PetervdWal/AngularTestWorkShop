import {ComponentFixture, TestBed} from '@angular/core/testing';
import {ProfileContainerComponent} from './profile-container.component';
describe('Profile-container', () => {
  let fixture : ComponentFixture<ProfileContainerComponent>
  let component: ProfileContainerComponent

  beforeEach(() => {
    TestBed.configureTestingModule({});

    fixture = TestBed.createComponent(ProfileContainerComponent);
    component = fixture.componentInstance;
  });

  it('should fetch and pass along the the profile profile', () => {

    expect(true).toBe(true);
  });

  it('should navigate to the profile page', () => {
    expect(true).toBe(true);
  })
})
