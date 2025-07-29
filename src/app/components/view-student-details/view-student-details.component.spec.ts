import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ViewStudentDetailsComponent } from './view-student-details.component';
import { StudentService } from 'src/app/services/student.service';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';

describe('ViewStudentDetailsComponent', () => {
  let component: ViewStudentDetailsComponent;
  let fixture: ComponentFixture<ViewStudentDetailsComponent>;
  let mockStudentService: jasmine.SpyObj<StudentService>;

  beforeEach(async () => {
    mockStudentService = jasmine.createSpyObj('StudentService', ['getStudent']);

    mockStudentService.getStudent.and.returnValue(of({
      id: 1,
      name: 'Test Student',
      email: 'test@example.com',
      address: {
        district: 'Test District'
      },
      company: {
        name: 'Test Company',
        package: '5 LPA'
      }
    }));

    await TestBed.configureTestingModule({
      declarations: [ ViewStudentDetailsComponent ],
      imports: [HttpClientTestingModule],
      providers: [
        { provide: StudentService, useValue: mockStudentService },
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({ id: '1' })
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewStudentDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

