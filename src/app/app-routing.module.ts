// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./pages/register/register.module').then(m => m.RegisterPageModule)
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./pages/dashboard/dashboard.module').then(m => m.DashboardPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'note-upload',
    loadChildren: () => import('./pages/note-upload/note-upload.module').then(m => m.NoteUploadPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'group-detail/:id',
    loadChildren: () => import('./pages/group-detail/group-detail.module').then(m => m.GroupDetailPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'master-note/:groupId',
    loadChildren: () => import('./pages/master-note/master-note.module').then(m => m.MasterNotePageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'quiz/:quizId',
    loadChildren: () => import('./pages/quiz/quiz.module').then(m => m.QuizPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'settings',
    loadChildren: () => import('./pages/settings/settings.module').then(m => m.SettingsPageModule),
    canActivate: [AuthGuard]
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}