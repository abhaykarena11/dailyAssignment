import { Component } from '@angular/core';
import { FormControl, FormControlName, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  contactForm = new FormGroup({
    firstName : new FormControl('', [
      Validators.required
    ]),
    lastName : new FormControl('', [
      Validators.required
    ]),
    mobileNumber : new FormControl('', [
      Validators.required,
      Validators.maxLength(10)
    ]),
    email : new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    Description : new FormControl('', [
      Validators.required
    ])
  })
  submit(){
    console.log(this.contactForm.value);
  }
}
