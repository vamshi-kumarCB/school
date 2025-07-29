import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AllStudentsComponent } from './all-students.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { StudentService } from 'src/app/services/student.service';
import { FormsModule } from '@angular/forms';

describe('AllStudentsComponent', () => {
  let component: AllStudentsComponent;
  let fixture: ComponentFixture<AllStudentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AllStudentsComponent ],
      imports: [FormsModule,HttpClientTestingModule],
    
      providers: [StudentService]  
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllStudentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
