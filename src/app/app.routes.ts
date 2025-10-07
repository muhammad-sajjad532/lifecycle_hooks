import { Routes } from '@angular/router';
import { User } from './user/user';
import { Other } from './other/other';

export const routes: Routes = [
    { path: 'user', component: User },
    { path: 'other', component: Other }
];
