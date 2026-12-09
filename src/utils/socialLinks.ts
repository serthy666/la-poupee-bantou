import type { SocialLinks } from '../types';

export interface ResolvedSocialLink {
  key: string;
  name: string;
  href: string;
}

/** Ensure an admin-typed link is absolute (e.g. "snapchat.com/add/x" -> "https://snapchat.com/add/x"). */
export const normalizeSocialUrl = (raw: string): string => {
  const url = raw.trim();
  if (!url) return '';
  if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
  return `https://${url.replace(/^\/+/, '')}`;
};

/** Built-in channels + admin-defined custom networks, skipping empty entries. */
export const getAllSocialLinks = (social: SocialLinks): ResolvedSocialLink[] => {
  const builtIn: ResolvedSocialLink[] = [
    { key: 'tiktok', name: 'TikTok', href: social.tiktok },
    { key: 'instagram', name: 'Instagram', href: social.instagram },
    { key: 'youtube', name: 'YouTube', href: social.youtube },
    { key: 'linkedin', name: 'LinkedIn', href: social.linkedin },
    { key: 'facebook', name: 'Facebook', href: social.facebook },
  ];
  const custom: ResolvedSocialLink[] = (social.customLinks ?? []).map((link) => ({
    key: `custom-${link.id}`,
    name: link.name.trim(),
    href: link.url,
  }));
  return [...builtIn, ...custom]
    .map((l) => ({ ...l, href: normalizeSocialUrl(l.href ?? '') }))
    .filter((l) => l.name && l.href);
};
