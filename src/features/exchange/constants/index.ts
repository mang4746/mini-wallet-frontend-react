export type ExchangeStatus = "pending" | "completed" | "rejected";

interface StatusConfig {
  label: string;
  className: string;
}

export const EXCHANGE_STATUS_CONFIG: Record<ExchangeStatus, StatusConfig> = {
  pending: {
    label: "Pendiente",
    className: "badge-info",
  },
  completed: {
    label: "Completado",
    className: "badge-success",
  },
  rejected: {
    label: "Rechazado",
    className: "badge-error",
  },
};