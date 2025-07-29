import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {



  constructor(private authService:AuthService, private router:Router){}

    public loginForm:FormGroup= new FormGroup({
      email: new FormControl(),
      password: new FormControl()

    });

    loading: boolean=false;
    login(){
      this.loading=true;
      this.authService.doLogin(this.loginForm.value).subscribe(
        (data)=>{
          this.loading=false;
          this.router.navigateByUrl("/dashboard/all-students");
          sessionStorage.setItem("token",data.token);

        },(error:any)=>{
          alert("Internal Server Error")
        }
      )
    }

   

}
