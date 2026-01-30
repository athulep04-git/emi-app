import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
    email:string=""
    password:string=""
  user:any={}

  login(){
    this.user=JSON.parse(sessionStorage.getItem('userDetails')||"")
    if(this.email===this.user.email){
       if(this.password===this.user.password){
      alert("Login success")
      window.location.href = '/emi';
    }
    else{
      alert("password missmatch")
    }
  }
   else{
    alert("please fill the form")
      } 
    }
  }
