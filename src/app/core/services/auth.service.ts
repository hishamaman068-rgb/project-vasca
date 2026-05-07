import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient) { }

  // 🔥 GET ALL USERS
  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // 🔥 SIGNUP
  signup(user: any): Observable<any> {
    const newUser = {
      ...user,
      isBlocked: false,   // 🔥 DEFAULT VALUE
      role: 'user'        // 🔥 DEFAULT ROLE
    };

    return this.http.post<any>(this.apiUrl, newUser);
  }

  // 🔥 UPDATE USER (BLOCK / UNBLOCK)
  updateUser(id: number, user: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, user);
  }

  // 🔥 LOGIN (UPDATED WITH BLOCK CHECK)
login(email: string, password: string): Observable<any> {
  return this.http
    .get<any[]>(`${this.apiUrl}?email=${email}&password=${password}`)
    .pipe(
      map(users => {

        if (!users || users.length === 0) {
          throw new Error('Invalid email or password');
        }

        const user = users[0];

        // 🔥 BLOCK CHECK
        if (user.isBlocked) {
          throw new Error('BLOCKED_USER');
        }

        return user;
      }),

        tap(user => {
          // ✅ SAVE SESSION HERE (BEST PRACTICE)
          localStorage.setItem('isLoggedIn', 'true');
          localStorage.setItem('currentUser', JSON.stringify(user));
        }),

        catchError(err => {
          if (err.status === 0) {
            return throwError(() =>
              new Error('Cannot connect to server. Start json-server')
            );
          }

          return throwError(() =>
            new Error(err.message || 'Login failed')
          );
        })
      );
  }

  // 🔐 CHECK LOGIN
  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  // 👤 CURRENT USER
  getCurrentUser(): any {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  // 🚪 LOGOUT
  logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
  }
}