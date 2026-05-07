import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  signupForm: FormGroup;
  errorMessage: string = '';
  
  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private toastr: ToastrService,
    private authService: AuthService
  ) {
    this.signupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validator: this.passwordMatchValidator });
  }

  passwordMatchValidator(g: FormGroup) {
    return g.get('password')?.value === g.get('confirmPassword')?.value
      ? null : { 'mismatch': true };
  }

  onSubmit() {
    if (this.signupForm.invalid) return;

    const { name, email, password, confirmPassword } = this.signupForm.value;

    if (password !== confirmPassword) {
      this.toastr.error("Passwords do not match");
      return;
    }

    this.authService.getUsers().subscribe(users => {
      const existingUser = users.find((u: any) => u.email === email);
      if (existingUser) {
        this.toastr.error("User already exists. Please login.");
        return;
      }

      const newUser = {
        name,
        email,
        password,
        role: 'customer',
        isBlocked: false,
        orders: []
      };

      this.authService.signup(newUser).subscribe({
        next: () => {
          this.toastr.success('Account created successfully!', 'Signup Success');
          this.router.navigate(['/auth/login']);
        },
        error: () => {
          this.toastr.error('Signup failed. Please try again.');
        }
      });
    });
  }
}

