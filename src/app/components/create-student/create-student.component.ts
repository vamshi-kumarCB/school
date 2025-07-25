import { Component } from '@angular/core';
import { Form, FormArray, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-create-student',
  templateUrl: './create-student.component.html',
  styleUrls: ['./create-student.component.css']
})
export class CreateStudentComponent {

  public studentForm:FormGroup =new FormGroup({

    name:new FormControl(),
    gender:new FormControl(),
    email:new FormControl(),
    mobile:new FormControl(),
    batch:new FormControl(),

    address:new FormGroup({
      city:new FormControl(),
      mandal:new FormControl(),
      district:new FormControl(),
      state:new FormControl(),
      pincode:new FormControl(),
    }),

    education:new FormArray([]),

    company:new FormGroup({
      name: new FormControl(),
      location:new FormControl(),
      package: new FormControl(),
      offerDate: new FormControl(),
    }),
    type:new FormControl(),

  });

   get educationFormArray(){
    return this.studentForm.get('education') as FormArray;
   }
   addEducation(){
    this.educationFormArray.push(
      new FormGroup({
        qualification: new FormControl(),
        year: new FormControl(),
        percentage:new FormControl(),
      }),
    )

   }
   delete(id:number){
    this.educationFormArray.removeAt(id);
   }

    constructor(){
    this.studentForm.get('type')?.valueChanges.subscribe(
      (data:any)=>{
        console.log(data);
        if(data==true){
          this.studentForm.addControl('socialmedia',new FormControl);
          this.studentForm.addControl('office',new FormControl);
          this.studentForm.removeControl('referralName');

        }else{
          this.studentForm.addControl('referralName', new FormControl);
          this.studentForm.removeControl('socialmedia');
          this.studentForm.removeControl('office');


        }

      },(error:any)=>{
        alert("Unable to get data")
      }
    )
  }

  create(){
    console.log(this.studentForm.value);
  }

}
