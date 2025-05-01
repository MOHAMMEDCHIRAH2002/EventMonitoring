import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { TokenStorageService } from '../services/token-storage.service';
import { UserIdentities } from '../common/user-identities.class';



export const adminGuard: CanActivateFn = () => {
    const authService = inject(TokenStorageService);
    return authService.hasRole(UserIdentities.Admin);
  };


export const labdataGuard: CanActivateFn = () => {
const authService = inject(TokenStorageService);
const roles = UserIdentities.withAdmin(UserIdentities.LabDataEditor);
return authService.hasAnyRole(roles);
};

export const manualentryGuard: CanActivateFn = () => {
    const authService = inject(TokenStorageService);
    const roles = UserIdentities.withAdmin(UserIdentities.ManualDataEditor);
    return authService.hasAnyRole(roles);
    };

export const stopeventGuard: CanActivateFn = () => {
    const authService = inject(TokenStorageService);
    const roles = UserIdentities.withAdmin(UserIdentities.DownTimeEventEditor);
    return authService.hasAnyRole(roles);
};
  