import { Component} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  submit(form : any){
    console.log("Name: ",form.value.name);
    console.log("Email:",form.value.email);
    console.log("Password: ",form.value.password);
  }
}
