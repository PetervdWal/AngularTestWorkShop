

import {ProfileComponent} from './profile.component';
import {ComponentFixture, TestBed} from '@angular/core/testing';

describe('ProfileComponent', () => {
  let component: ProfileComponent;
  let fixture: ComponentFixture<ProfileComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    fixture = TestBed.createComponent(ProfileComponent);
    component = fixture.componentInstance;
  })

  it("should create", () => {
    expect(component).toBeTruthy();

  });


  it('should display a name', () => {
    //Fix this test
    expect(true).toBe(true);
  });

  it('should display a birthdate', () => {
    //Fix this test
    expect(true).toBe(true);
  });

  it('should display a senior message', () => {
    expect(true).toBe(true);
  })
})
