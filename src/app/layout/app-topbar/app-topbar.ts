import {
  Component,
  ElementRef,
  HostListener,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StyleClassModule } from 'primeng/styleclass';
import { SIGN_IN_ROUTE_URL } from '../../shared/constants/route-url.constant';
import { LayoutService } from '../../shared/services/layout.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [RouterModule, CommonModule, StyleClassModule],
  templateUrl: './app-topbar.html',
})
export class AppTopbar {
  private readonly router = inject(Router);
  private readonly profileContainer = viewChild<ElementRef>('profileContainer');

  isProfileMenuOpen = signal(false);

  constructor(public layoutService: LayoutService) {}

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const container = this.profileContainer()?.nativeElement;
    if (container && !container.contains(event.target)) {
      this.isProfileMenuOpen.set(false);
    }
  }

  toggleDarkMode() {
    this.layoutService.layoutConfig.update(state => ({
      ...state,
      darkTheme: !state.darkTheme,
    }));
  }

  toggleProfileMenu(): void {
    this.isProfileMenuOpen.update(isOpen => !isOpen);
  }

  onLogout(): void {
    this.isProfileMenuOpen.set(false);
    this.router.navigateByUrl(SIGN_IN_ROUTE_URL);
  }
}
