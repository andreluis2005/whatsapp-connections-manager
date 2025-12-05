export enum ConnectionStatus {
  ACTIVE = 'Ativo',
  REGISTERING = 'Registrando',
  FAILED = 'Falha'
}

export interface Connection {
  id: string;
  name: string;
  phone: string;
  status: ConnectionStatus;
  lastUpdated: string;
  isDefault: boolean;
}

export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalItems: number;
}
