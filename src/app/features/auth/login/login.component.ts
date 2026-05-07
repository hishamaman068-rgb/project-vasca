import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { WishlistService } from 'src/app/core/services/wishlist.service';
import { CartService } from 'src/app/core/services/cart.service';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginForm: FormGroup;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private toastr: ToastrService,
    private wishlistService: WishlistService,
    private cartService: CartService,
    private authService: AuthService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) return;

    const { email, password } = this.loginForm.value;

    this.authService.login(email, password).subscribe({

      next: (user) => {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify(user));

       
        this.cartService.loadCart();
        this.wishlistService.loadWishlist();

        this.toastr.success('Login successful!', 'Welcome');

       
        if (user.role === 'admin') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/']);
        }
      },

      error: (err) => {

  if (err.message === 'BLOCKED_USER') {
    this.toastr.error(
      'You cant login. You have been blocked by admin',
      'Access Denied'
    );
  } else {
    this.toastr.error(
      err.message || 'Invalid email or password',
      'Login Failed'
    );
  }

}

    });
  }
  isMuted: boolean = true;

toggleSound(video: HTMLVideoElement): void {

  video.muted = !video.muted;

  this.isMuted = video.muted;

}
}