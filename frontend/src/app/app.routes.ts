import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/profile/profile').then(m => m.Profile)
    },
     {
        path: 'ai-chat',
        loadComponent: () => import('./pages/ai-chat/ai-chat').then(m => m.AiChat)
    }
];
