import React from 'react';
import { Connection, ConnectionStatus } from '../../types';
import { MoreHorizontal, Trash2, Edit2, CheckCircle2, QrCode, Smartphone, XCircle } from 'lucide-react';

interface PhoneTableProps {
  data: Connection[];
  onEdit: (connection: Connection) => void;
  onDelete: (id: string) => void;
  onSetDefault: (id: string) => void;
}

const PhoneTable: React.FC<PhoneTableProps> = ({
  data,
  onEdit,
  onDelete,
  onSetDefault,
}) => {
  const getStatusColor = (status: ConnectionStatus) => {
    switch (status) {
      case ConnectionStatus.ACTIVE:
        return 'bg-green-100 text-green-700 ring-1 ring-green-600/20';
      case ConnectionStatus.REGISTERING:
        return 'bg-blue-100 text-blue-700 ring-1 ring-blue-600/20';
      case ConnectionStatus.FAILED:
        return 'bg-red-100 text-red-700 ring-1 ring-red-600/20';
      default:
        return 'bg-gray-100 text-gray-700 ring-1 ring-gray-600/20';
    }
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-100">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 mb-4">
          <Smartphone size={32} />
        </div>
        <h3 className="text-lg font-medium text-gray-900">Nenhuma conexão encontrada</h3>
        <p className="text-gray-500 mt-1">Adicione um novo WhatsApp para começar.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-t-2xl border border-gray-100 shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-gray-500">Nome</th>
            <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-gray-500">Status</th>
            <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-gray-500">Telefone</th>
            <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-gray-500">Última Atualização</th>
            <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-gray-500 text-center">Ações</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50 transition-colors group">
              <td className="py-4 px-6">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.isDefault ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-500'}`}>
                    <Smartphone size={20} />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{item.name}</div>
                    {item.isDefault && (
                      <span className="text-xs text-indigo-600 font-medium">Padrão</span>
                    )}
                  </div>
                </div>
              </td>
              <td className="py-4 px-6">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                  {item.status}
                </span>
              </td>
              <td className="py-4 px-6 text-sm text-gray-600 font-mono">
                {item.phone}
              </td>
              <td className="py-4 px-6 text-sm text-gray-500">
                {formatDate(item.lastUpdated)}
              </td>
              <td className="py-4 px-6">
                <div className="flex items-center justify-center gap-2">
                  <button 
                    onClick={() => onSetDefault(item.id)}
                    title={item.isDefault ? "Já é padrão" : "Definir como padrão"}
                    disabled={item.isDefault}
                    className={`p-2 rounded-lg transition-colors ${item.isDefault ? 'text-indigo-600 bg-indigo-50' : 'text-gray-400 hover:text-indigo-600 hover:bg-gray-100'}`}
                  >
                    <CheckCircle2 size={18} />
                  </button>
                  
                  <button 
                    title="QR Code"
                    className="p-2 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                  >
                    <QrCode size={18} />
                  </button>

                  <button 
                    onClick={() => onEdit(item)}
                    title="Editar"
                    className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                  >
                    <Edit2 size={18} />
                  </button>

                  <div className="h-4 w-px bg-gray-200 mx-1"></div>

                  <button 
                    onClick={() => onDelete(item.id)}
                    title="Excluir"
                    className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PhoneTable;
