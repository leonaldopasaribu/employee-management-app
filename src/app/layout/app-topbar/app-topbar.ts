import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MenuModule } from 'primeng/menu';
import { StyleClassModule } from 'primeng/styleclass';
import { SIGN_IN_ROUTE_URL } from '../../shared/constants/route-url.constant';
import { LayoutService } from '../../shared/services/layout.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [RouterModule, CommonModule, MenuModule, StyleClassModule],
  templateUrl: './app-topbar.html',
})
export class AppTopbar {
  private readonly router = inject(Router);

  items: MenuItem[] = [
    {
      label: 'Logout',
      icon: 'pi pi-sign-out',
      command: () => this.onLogout(),
    },
  ];

  constructor(public layoutService: LayoutService) {}

  toggleDarkMode() {
    this.layoutService.layoutConfig.update(state => ({
      ...state,
      darkTheme: !state.darkTheme,
    }));
  }

  onLogout(): void {
    this.router.navigateByUrl(SIGN_IN_ROUTE_URL);
  }
}
