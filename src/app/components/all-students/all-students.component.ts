import { Component } from '@angular/core';
import { StudentService } from 'src/app/services/student.service';

@Component({
  selector: 'app-all-students',
  templateUrl: './all-students.component.html',
  styleUrls: ['./all-students.component.css']
})
export class AllStudentsComponent {
  loading:boolean=false;

  students:any[]=[];

  constructor(private studentService:StudentService){
        this.loadStudent();

  }

   loadStudent(){
    this.loading=true;
    this.studentService.getStudents().subscribe(
      (data:any)=>{
        console.log(data);
        this.loading=false;
        this.students=data;
      },(error:any)=>{
              alert("internal server error")
      }
    )
   }

   column:string="";
   order:string="";

   sort(){
    console.log(this.column,this.order);
    this.loading=true;
          this.studentService.getsort(this.column,this.order).subscribe(
            (data:any)=>{
              this.loading=false;
              this.students=data;
              console.log(this.students);
            },(error:any)=>{
              alert("Internal Server Error");
            }
          )

   }

   item:any;
   page:any;

   pagination(){
    this.loading=true;
        this.studentService.getpagination(this.item,this.page).subscribe(
          (data:any)=>{
            this.loading=false;
            this.students=data;
          },(error:any)=>{
            alert("Internal Server Error");
          }
        )
   }

   term:any;

   filter(){
    this.loading=true;
    this.studentService.getsearch(this.term).subscribe(
      (data:any)=>{
        this.loading=false;
        this.students=data;
      },(error:any)=>{
        alert("Internal Server Error");
      }
    )
   }

   
   delete(id:any){
    if(confirm("Are you sure to Delete")==true){
      this.studentService.deletestudent(id).subscribe(
        (data:any)=>{
          alert("Record Deleted Successfully!");
          this.loadStudent();
        },(error:any)=>{
          alert("Internal Server Error");
        }
      )
    }else{
      alert("You have Cancelled");
    }

   }
   

}
