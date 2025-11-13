/**
 * Admin System Configuration
 * 
 * Admin Email: shubhamsahu9372580326@gmail.com
 * Privileges:
 * - Full monitoring and management control
 * - Approve/reject auto-scraped posts
 * - Edit/delete posts
 * - Manage analytics
 */

export const ADMIN_EMAIL = 'shubhamsahu9372580326@gmail.com';

export function isAdmin(userEmail: string | null | undefined): boolean {
  if (!userEmail) return false;
  return userEmail.toLowerCase() === ADMIN_EMAIL.toLowerCase();
}

export function requireAdmin(userEmail: string | null | undefined): void {
  if (!isAdmin(userEmail)) {
    throw new Error('Unauthorized: Admin access required');
  }
}
