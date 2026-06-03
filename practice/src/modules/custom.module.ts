import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import { CustomComponent } from './custom.component';
import { OtherCustomComponent } from './other-custom.component';
const customRoutes:Routes = [
    {
        path: '',
        component: CustomComponent
    },
    {
        path: 'other-custom',
        component: OtherCustomComponent
    }
];
@NgModule({
    declarations: [],
    imports: [RouterModule.forChild(customRoutes)],
    exports: []
})
export class CustomModule {}