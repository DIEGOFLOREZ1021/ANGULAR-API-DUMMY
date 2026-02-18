import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell';
import { HomeComponent } from './pages/home/home';

export const routes: Routes = [{
    path:'',
    component:ShellComponent,
    children:[
        {path: '', component: HomeComponent},
        {path: '**' , redirectTo: ''}
    ]
}];

