import React from 'react';
import BaseModal from './BaseModal';
import { AlertCircle } from 'lucide-react';

interface ConfirmPhoneModalProps {
  isOpen: boolean;
  phone: string;
  onCancel: () => void;
  onConfirm: () => void;
}

const ConfirmPhoneModal: React.FC<ConfirmPhoneModalProps> = ({
  isOpen,
  phone,
  onCancel,
  onConfirm
}) => {
  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onCancel}
      title="Confirmar número"
      maxWidth="max-w-sm"
    >
      <div className="flex flex-col items-center text-center gap-4">
        <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
          <AlertCircle size={24} />
        </div>
        
        <div>
          <h4 className="text-2xl font-bold text-gray-900 mb-1">{phone}</h4>
          <p className="text-gray-500">Este número de telefone está correto?</p>
        </div>

        <div className="flex flex-col w-full gap-3 pt-4">
          <button
            onClick={onConfirm}
            className="w-full px-4 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all hover:shadow-blue-300"
          >
            Sim, continuar
          </button>
          <button
            onClick={onCancel}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Não, editar
          </button>
        </div>
      </div>
    </BaseModal>
  );
};

export default ConfirmPhoneModal;
