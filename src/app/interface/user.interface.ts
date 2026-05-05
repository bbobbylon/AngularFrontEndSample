export interface User {
  id: number;
  username: string;
  email: string;
  phoneNumber: string;
  firstName?: string;
  lastName?: string;
  address?: string;
  title?: string;
  bio?: string;
  imageUrl?: string;
  enabled: boolean;
  isNotLocked: boolean;
  isUsingMfa: boolean;
  createdAt: Date;
  roleName: string;
  permissions: string;
}
