import { Component } from '@angular/core';
import{ FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule,RouterOutlet],
  templateUrl: './login.component.html',
 styleUrls: ['./login.component.css']

})
export class LoginComponent {
  loginObj:any ={
    username: '',
    password: ''
  }
  constructor(private router: Router) { }

  onLogin(){
    if(this.loginObj.username == "anushka" && this.loginObj.password == "anushka"){
      console.log("Login");
      // this.router.navigate(['/layout/products']);
      this.router.navigate(['layout/products']);
  }
  else{
    alert("Wrong Credentials");
  }

}}
