export function isPublicApiEnabled() {
  return import.meta.env.VITE_ENABLE_PUBLIC_API === 'true';
}
