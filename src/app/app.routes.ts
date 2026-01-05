import { Routes } from '@angular/router';
import { FacultativeListComponent } from './facultative-list/facultative-list.component';
import { PolicySelectionComponent } from './policy-selection/policy-selection.component';
import { FacArrangementComponent } from './fac-arrangement/fac-arrangement.component';
import { FacDnCnEntryComponent } from './fac-dn-cn/fac-dn-cn-entry.component';
import { FacPlacementStatusComponent } from './fac-placement-status/fac-placement-status.component';
import { FacPremiumInfoComponent } from './fac-premium-info/fac-premium-info.component';

export const routes: Routes = [
  { path: '', component: FacultativeListComponent },
  { path: 'policy-selection', component: PolicySelectionComponent },
  { path: 'fac-arrangement', component: FacArrangementComponent },
  { path: 'fac-dn-cn-entry', component: FacDnCnEntryComponent },
  { path: 'fac-placement-status', component: FacPlacementStatusComponent },
  { path: 'fac-premium-info', component: FacPremiumInfoComponent },
  { path: '**', redirectTo: '' }
];
