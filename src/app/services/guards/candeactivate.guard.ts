import { Injectable } from '@angular/core';
import { CanDeactivate, Router, } from '@angular/router';
import { Observable } from 'rxjs';
import { CreateStudentComponent } from 'src/app/components/create-student/create-student.component';


@Injectable({
  providedIn: 'root'
})

export class CandeactivateGuard implements CanDeactivate<CreateStudentComponent> {
  constructor(private router:Router){}
  canDeactivate(
    component: CreateStudentComponent,
   ): Observable<boolean> | Promise<boolean> | boolean {
      if (component.studentForm.dirty && !component.submitted){
        return confirm('You have unsaved changes. Do you really want to leave?');

      }
      this.router.navigateByUrl("/dashboard/all-students");
      return true;
  }
  
}
