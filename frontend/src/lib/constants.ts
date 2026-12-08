import { navigation, contact } from './site-content';
import type { NavItem, FooterColumn, IconCard } from '@/types';

export const SITE_NAME = 'Foundation for African Empowerment';
export const SITE_URL = 'https://www.thefaeafrica.org';
export const SITE_DESCRIPTION = 'Building inclusive learning spaces with communities in Tanzania. Every child deserves a place to learn.';
export const MAIN_NAV: NavItem[] = navigation.map(group => ({
  label: group.title, href: group.href,
  dropdown: group.links.map(([label, href]) => ({ label, href })),
}));
export const UTILITY_NAV: NavItem[] = [];
export const FOOTER_COLUMNS: FooterColumn[] = navigation.map(group => ({
  heading: group.title, href: group.href,
  links: group.links.map(([label, href]) => ({ label, href })),
}));
export const SOCIAL_LINKS = [{ platform: 'Instagram', href: contact.instagram, icon: 'instagram' }];
export const ICON_CARDS: IconCard[] = [];
