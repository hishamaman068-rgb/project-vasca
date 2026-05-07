import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: any = null;
  profileForm!: FormGroup;
  isEditMode: boolean = false;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private authService: AuthService,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadUserData();
  }

  loadUserData() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      this.user = JSON.parse(userData);
      this.initForm();
    }
  }

  initForm() {
    this.profileForm = this.fb.group({
      name: [this.user.name, [Validators.required, Validators.minLength(3)]],
      email: [this.user.email, [Validators.required, Validators.email]]
    });
  }

  onEdit() {
    this.isEditMode = true;
  }

  onCancel() {
    this.isEditMode = false;
    this.initForm(); // Reset form
  }

  onUpdate() {
    if (this.profileForm.invalid) return;

    const updatedUser = { ...this.user, ...this.profileForm.value };

    this.authService.updateUser(this.user.id, updatedUser).subscribe({
      next: (res) => {
        localStorage.setItem('currentUser', JSON.stringify(res));
        this.user = res;
        this.isEditMode = false;
        this.toastr.success('Profile updated successfully!');
      },
      error: () => {
        this.toastr.error('Failed to update profile.');
      }
    });
  }

  goToOrders() {
    this.router.navigate(['/orders']);
  }
}

