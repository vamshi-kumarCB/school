import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StudentService } from 'src/app/services/student.service';

@Component({
  selector: 'app-view-student-details',
  templateUrl: './view-student-details.component.html',
  styleUrls: ['./view-student-details.component.css']
})
export class ViewStudentDetailsComponent {

  id:number=0;
  studentDetails:any=[];

  constructor(private studentService:StudentService, private activatedRoute:ActivatedRoute){

    activatedRoute.params.subscribe(
      (data:any)=>{
        this.id=data.id;
      },(error:any)=>{
        alert("Internal Server Error");
      }
    )

    studentService.getStudent(this.id).subscribe(
      (data:any)=>{
        this.studentDetails=data;
      },(error:any)=>{
        alert("Internal Server Error");
      }
    )
  }





}
