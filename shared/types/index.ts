// Shared types for Zero-Trust Network Analyzer

export interface User {
  id: string;
  email: string;
  username: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Feature-specific types
export interface Incidentresponse {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateIncidentresponseRequest {
  name: string;
  description: string;
}

export interface UpdateIncidentresponseRequest {
  name?: string;
  description?: string;
}

export interface Threatdetection {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateThreatdetectionRequest {
  name: string;
  description: string;
}

export interface UpdateThreatdetectionRequest {
  name?: string;
  description?: string;
}

export interface Ratelimiting {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateRatelimitingRequest {
  name: string;
  description: string;
}

export interface UpdateRatelimitingRequest {
  name?: string;
  description?: string;
}

export interface Datavalidation {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDatavalidationRequest {
  name: string;
  description: string;
}

export interface UpdateDatavalidationRequest {
  name?: string;
  description?: string;
}

export interface Errorhandling {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateErrorhandlingRequest {
  name: string;
  description: string;
}

export interface UpdateErrorhandlingRequest {
  name?: string;
  description?: string;
}

export interface Apidocumentation {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateApidocumentationRequest {
  name: string;
  description: string;
}

export interface UpdateApidocumentationRequest {
  name?: string;
  description?: string;
}

export interface Monitoringdashboard {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateMonitoringdashboardRequest {
  name: string;
  description: string;
}

export interface UpdateMonitoringdashboardRequest {
  name?: string;
  description?: string;
}

export interface Securityauditlogs {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateSecurityauditlogsRequest {
  name: string;
  description: string;
}

export interface UpdateSecurityauditlogsRequest {
  name?: string;
  description?: string;
}

export interface Userauthentication {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserauthenticationRequest {
  name: string;
  description: string;
}

export interface UpdateUserauthenticationRequest {
  name?: string;
  description?: string;
}

export interface Vulnerabilityscanner {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateVulnerabilityscannerRequest {
  name: string;
  description: string;
}

export interface UpdateVulnerabilityscannerRequest {
  name?: string;
  description?: string;
}
