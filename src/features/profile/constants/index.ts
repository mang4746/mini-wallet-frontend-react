export type UserStatus = "active" | "suspended" | "blocked";

interface StatusConfig {
  label: string;
  className: string;
}

export const USER_STATUS_CONFIG: Record<UserStatus, StatusConfig> = {
  active: {
    label: "Activo",
    className: "badge-info",
  },
  suspended: {
    label: "Suspendido",
    className: "badge-warning",
  },
  blocked: {
    label: "Bloqueado",
    className: "badge-error",
  },
};