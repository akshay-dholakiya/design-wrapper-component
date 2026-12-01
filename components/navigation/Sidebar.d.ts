import * as React from 'react';

export interface SidebarMenuItem {
  title: React.ReactNode;
  path?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  variant?: string;
  disabled?: boolean;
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
  /** Overrides the Profile link; null/omitted keeps the built-in prod/local URL. */
  profileUrl?: string | null;
}

declare const Sidebar: React.FC<SidebarProps>;
export default Sidebar;
