import { inject } from "@angular/core";
import { Auth, User, user } from "@angular/fire/auth";
import { CanActivateFn, Router } from "@angular/router";
import { map, take } from "rxjs";

export const AuthGuard: CanActivateFn = () => {
    const auth = inject(Auth);
    const router = inject(Router);

    return user(auth).pipe(
        take(1),
        map((currentUser: User | null) => {
            if(currentUser) {
                return true;
            }
            return router.createUrlTree(['/auth']);
        })
    )
}