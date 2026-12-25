export interface NavItem {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  description: string;
  url: string;
  locale: string;
  links: {
    github?: string;
    x?: string;
    linkedin?: string;
  };
  navigation: NavItem[];
}

export interface ApiResponse<TData = unknown> {
  success: boolean;
  data?: TData;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
  timestamp: string;
}

export interface HealthCheckPayload {
  status: "ok" | "degraded";
  environment: string;
  uptimeSeconds: number;
  version: string;
}
