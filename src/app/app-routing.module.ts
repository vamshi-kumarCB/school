import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AuthGuard } from './services/guards/auth.guard';
import { CreateStudentComponent } from './components/create-student/create-student.component';
import { AllStudentsComponent } from './components/all-students/all-students.component';
import { CandeactivateGuard } from './services/guards/candeactivate.guard';
import { ViewStudentDetailsComponent } from './components/view-student-details/view-student-details.component';
import { ErrorPageComponent } from './components/error-page/error-page.component';
import { LoadingComponent } from './components/loading/loading.component';

const routes: Routes = [
{path:'', component:LoginComponent},
{path:'dashboard', component:DashboardComponent,canActivate:[AuthGuard],children:[
{path:'create-student', component:CreateStudentComponent, canDeactivate: [CandeactivateGuard] },
{path:'all-students', component:AllStudentsComponent},
{path:'edit-student/:id', component:CreateStudentComponent},
{path:'view-student-details/:id', component:ViewStudentDetailsComponent}
]},
{path:'loading', component:LoadingComponent},

{path:'**', component:ErrorPageComponent},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
