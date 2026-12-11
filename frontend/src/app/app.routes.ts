import { Routes } from '@angular/router';
import { InternLayout } from './components/layout/intern-layout/intern-layout';
import { Signin } from './features/auth/signin/signin';
import { Signup } from './features/auth/signup/signup';
import { Board } from './features/board/board';
import { SpaceSettings } from './features/space-settings/space-settings';
import { Space } from './features/space/space';
import { authGuard } from './guards/auth-guard';
import { dashboardRedirectGuard } from './guards/dashboard-redirect-guard';
import { Dashboard } from './features/dashboard/dashboard';
import { Settings } from './features/settings/settings';

export const routes: Routes = [
  { path: '', pathMatch: 'full', canActivate: [dashboardRedirectGuard], children: [] },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard], children: [] },
  { path: 'settings', component: Settings, canActivate: [authGuard], children: [] },
  {
    path: 'auth',
    children: [
      { path: 'sign-in', component: Signin, title: 'Sign in page' },
      { path: 'sign-up', component: Signup, title: 'Sign up page' },
    ],
  },
  {
    path: 'space/:spaceId',
    component: InternLayout,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Space, title: 'Dashboard page' },
      { path: 'board/:boardId', component: Board, title: 'Board page' },
      { path: 'settings', component: SpaceSettings, title: 'Settings page' },
    ],
  },
  { path: '**', canActivate: [dashboardRedirectGuard], children: [] },
];