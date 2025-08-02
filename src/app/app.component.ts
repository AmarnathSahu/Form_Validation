import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FormGroup, FormControl, Validators, ReactiveFormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
    registrationForm = new FormGroup({
        name: new FormControl('', [Validators.required, Validators.minLength(3)]),
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [
            Validators.required,
            Validators.minLength(6),
        ]),
    });

    isPopupVisible = false;

    get name() {
        return this.registrationForm.get('name');
    }
    get email() {
        return this.registrationForm.get('email');
    }
    get password() {
        return this.registrationForm.get('password');
    }

    onSubmit() {
        if (this.registrationForm.valid) {
            this.isPopupVisible = true;
            console.log('Form Submitted', this.registrationForm.value);
        } else {
            console.log('Form is invalid');
        }
    }
    
    closePopup() {
        this.isPopupVisible = false;
    }

}
