import { ConnectionStatus } from './types';

export const STORAGE_KEY = 'whatsapp_connection_list';

export const STATUS_OPTIONS = [
  { label: 'Todos', value: '' },
  { label: 'Ativo', value: ConnectionStatus.ACTIVE },
  { label: 'Registrando', value: ConnectionStatus.REGISTERING },
  { label: 'Falha', value: ConnectionStatus.FAILED },
];

export const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];
