import * as React from 'react';

export interface SidebarMenuItem {
  title: React.ReactNode;
  path?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  variant?: string;
  disabled?: boolean;
  /** rich hover content shown instead of the title (also when expanded) */
  tooltip?: React.ReactNode;
  children?: SidebarMenuItem[];
}

export interface SidebarProps {
  menuItems?: SidebarMenuItem[];
  bottomMenuItems?: SidebarMenuItem[];
  logo?: string;
  onOpenChange?: (open: boolean) => void;
  showProfile?: boolean;
  showLogout?: boolean;
  onLogout?: () => void;
  /** /me payload; hovering the built-in Profile item shows all of it */
  user?: Record<string, any>;
  /** Overrides the Profile link; null/omitted keeps the built-in prod/local URL. */
  profileUrl?: string | null;
}

export const ProfileCard: React.FC<{ user?: Record<string, any> }>;

declare const Sidebar: React.FC<SidebarProps>;
export default Sidebar;
