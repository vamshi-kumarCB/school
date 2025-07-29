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
  loading:boolean=false;

  constructor(private studentService:StudentService, private activatedRoute:ActivatedRoute){

    this.loading=true;
    activatedRoute.params.subscribe(
      (data:any)=>{
        this.loading=false;
        this.id=data.id;
      },(error:any)=>{
        alert("Internal Server Error");
      }
    )
      this.loading=true;
    studentService.getStudent(this.id).subscribe(
      (data:any)=>{
        this.loading=false;
        this.studentDetails=data;
      },(error:any)=>{
        alert("Internal Server Error");
      }
    )
  }


}
