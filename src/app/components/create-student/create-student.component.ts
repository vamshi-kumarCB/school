import { identifierName } from '@angular/compiler';
import { Component } from '@angular/core';
import { Form, FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from 'src/app/services/student.service';

@Component({
  selector: 'app-create-student',
  templateUrl: './create-student.component.html',
  styleUrls: ['./create-student.component.css']
})
export class CreateStudentComponent{
  submitted = false;

  public studentForm:FormGroup =new FormGroup({

    name:new FormControl('',[Validators.required]),
    gender:new FormControl('',[Validators.required]),
    email:new FormControl('',[Validators.required]),
    mobile:new FormControl('',[Validators.required,Validators.pattern('^[0-9]{10}$')]),
    batch:new FormControl('',[Validators.required]),

    address:new FormGroup({
      city:new FormControl(),
      mandal:new FormControl(),
      district:new FormControl('',[Validators.required]),
      state:new FormControl(),
      pincode:new FormControl('',[Validators.required, Validators.pattern('^[0-9]{6}$')]),
    }),

    education:new FormArray([]),

    company:new FormGroup({
      name: new FormControl(),
      location:new FormControl(),
      package: new FormControl(),
      offerDate: new FormControl(),
    }),
    sourceType:new FormControl(),
    sourceFrom: new FormControl(),
  });

  //add education
   get educationFormArray(){
    return this.studentForm.get('education') as FormArray;
   }

   addEducation(){
    this.educationFormArray.push(
      new FormGroup({
        qualification: new FormControl(),
        year: new FormControl(),
        percentage:new FormControl('',[Validators.required, Validators.min(0), Validators.max(100), 
      ]),
       
      }),
      
    )
   }

   //delete the add education
   delete(id:number){
    this.educationFormArray.removeAt(id);
   }

   id:number=0;
    constructor(private studentService:StudentService, private router:Router, private activatedRoute:ActivatedRoute){
      activatedRoute.params.subscribe(
        (data:any)=>{
          this.id=data.id;
        }
      )
      if(this.id){
        studentService.getStudent(this.id).subscribe(
          (data:any)=>{
            this.studentForm.patchValue(data);
          },(error:any)=>{
            alert("Internal Server Error");
          }
        )
      }
   
  }

  ngOnInit(){
           this.studentForm.get('sourceType')?.valueChanges.subscribe(
      (data:any)=>{
        console.log(data);
        if(data=='direct'){
          this.studentForm.addControl('direct',new FormControl);
          this.studentForm.removeControl('referralName');

        }else{
          this.studentForm.addControl('referralName', new FormControl);
          this.studentForm.removeControl('direct');
        }
      }
    );
          if (this.studentForm.get('sourceType')?.value === 'direct') {
         this.studentForm.addControl('direct', new FormControl());
         } else {
         this.studentForm.addControl('referralName', new FormControl());
        }
    
  }


  create(){

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }
    this.submitted = true;

    //Update
    if(this.id){
      this.studentService.updatestudent(this.id,this.studentForm.value).subscribe(
        (data:any)=>{
          alert("Student Record Updated Sucessfully");
          this.router.navigateByUrl('/dashboard/all-students');
        },(error:any)=>{
          alert("Internal Server Error");
        }
      )
    }else{
    
    //create
    this.studentService.createstudent(this.studentForm.value).subscribe(
      (data:any)=>{
        alert("Student Record Created Successfully");
        this.router.navigateByUrl('/dashboard/all-students');
      },
      (error:any)=>{
        alert("Internal server error");
      }
    )
   }
  }

}
