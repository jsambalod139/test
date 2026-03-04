import { Routes } from '@angular/router';
import { LoginComponents } from './components/auth/login/login-components/login-components';
import { Dashboard } from './components/dashboard/dashboard';
import { ProductList} from './components/pages/product-list/product-list';
import { MyOrder } from './components/pages/my-order/my-order';
import { OrderHistory } from './components/pages/order-history/order-history';

export const routes: Routes = [

    {path: '', redirectTo: 'login', pathMatch: 'full'},
    {path: 'login', component: LoginComponents},
    {
        path: 'dashboard', 
        component: Dashboard, 
        children: [

            {path: 'product-list', component: ProductList},
            {path: 'my-order', component: MyOrder},
            {path: 'order-history', component: OrderHistory},
    ]
  }
];
