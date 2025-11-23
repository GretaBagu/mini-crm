import { Routes } from '@angular/router';
import { CompanyFormComponent } from './company-form/company-form';
import { ConfirmationComponent } from './confirmation/confirmation.component';

export const routes: Routes = [
  { path: '', component: CompanyFormComponent },
  { path: 'confirmation', component: ConfirmationComponent }
];
