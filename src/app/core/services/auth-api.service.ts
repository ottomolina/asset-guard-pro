import { inject, Injectable } from '@angular/core';
import { Auth, signInWithEmailAndPassword, signOut, UserCredential } from '@angular/fire/auth';

@Injectable({
  providedIn: 'root',
})
export class AuthApiService {
  private auth = inject(Auth);

  public async loginWithCredentials(email: string, password: string): Promise<UserCredential> {
    return await signInWithEmailAndPassword(this.auth, email, password);
  }

  public async logout() {
    return await signOut(this.auth);
  }
  
}
