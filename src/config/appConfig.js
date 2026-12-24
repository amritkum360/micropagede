export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'
).replace(/\/+$/, '');

export const APP_DOMAIN = (
  process.env.NEXT_PUBLIC_APP_DOMAIN || 'localhost:3000'
).replace(/^https?:\/\//, '').replace(/\/+$/, '');

export const IS_LOCAL_DOMAIN =
  APP_DOMAIN.includes('localhost') || APP_DOMAIN.startsWith('127.0.0.1');

export const getAppProtocol = () => (IS_LOCAL_DOMAIN ? 'http' : 'https');

export const getSubdomainUrl = (subdomain) =>
  `${getAppProtocol()}://${subdomain}.${APP_DOMAIN}`;

export const getMainSiteUrl = () => `${getAppProtocol()}://${APP_DOMAIN}`;
