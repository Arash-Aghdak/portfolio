import { Component } from '@angular/core';


@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss']
})
export class ContactUsComponent {

  formData = {
    name: '',
    compname: '',
    email: '',
    phonenumber: '',
    message: ''
  };

  submitForm() {
    console.log(this.formData);
  }
}
 
