import { Routes } from '@angular/router';
import { DemoComponent } from '../component/demo.component';
import { DataBindingComponent } from '../template-and-data-binding/data-binding.component';
import { DirectiveComponent } from '../directives/directive.component';
import { PipeComponent } from '../pipes/pipe.component';
import { UserComponent } from '../services-and-dependency-injection/user.component';
import { WildcardComponent } from '../routing-and-navigation/wildcard.component';
import { NoAuthComponent } from '../routing-and-navigation/no-auth.component';
import { UserListComponent } from '../routing-and-navigation/userlist.coomponent';
import { UserDetailComponent } from '../routing-and-navigation/userdetail.component';
import { AuthGuard } from '../routing-and-navigation/authguard.service';

export const routes: Routes = [
    {
        path: 'not-found',
        component: WildcardComponent
    },
    {
        path: 'no-auth',
        component: NoAuthComponent
    },
    {
        path: 'component',
        component: DemoComponent
    },
    {
        path: 'data-binding',
        component: DataBindingComponent
    },
    {
        path: 'directive',
        component: DirectiveComponent
    },
    {
        path: 'pipe',
        component: PipeComponent
    },
    {
        path: 'custom',
        loadChildren: () => import('../modules/custom.module').then(m => m.CustomModule)
    },
    {
        path: 'services',
        component: UserComponent
    },
    {
        path: 'lazy',
        loadComponent: () => import('../routing-and-navigation/lazyloading.component').then(m => m.LazyLoadingComponent)
    },
    {
        path: 'users',
        component: UserListComponent,
        children: [
            {
                path: 'user/:id',
                component: UserDetailComponent,
                canActivate: [AuthGuard],
            }
        ],
    },
    {
        path: '**',
        redirectTo: 'not-found'
    }
];
