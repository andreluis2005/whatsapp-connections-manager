import React, { useState, useEffect } from 'react';
import BaseModal from './BaseModal';
import TextInput from '../Inputs/TextInput';
import PhoneInput from '../Inputs/PhoneInput';
import { validatePhone } from '../../utils/validatePhone';

interface AddPhoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, phone: string) => void;
  initialData?: { name: string; phone: string } | null;
}

const AddPhoneModal: React.FC<AddPhoneModalProps> = ({ 
  isOpen, 
  onClose, 
  onSave,
  initialData 
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  // Reset or fill form when modal opens
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setName(initialData.name);
        setPhone(initialData.phone);
      } else {
        setName('');
        setPhone('');
      }
      setErrors({});
    }
  }, [isOpen, initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { name?: string; phone?: string } = {};

    if (!name.trim()) newErrors.name = 'Nome é obrigatório';
    if (!phone.trim()) newErrors.phone = 'Telefone é obrigatório';
    else if (!validatePhone(phone)) newErrors.phone = 'Formato inválido. Use (DD) XXXXX-XXXX';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave(name, phone);
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? "Editar WhatsApp" : "Adicionar WhatsApp"}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <TextInput
          label="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Comercial Principal"
          error={errors.name}
          autoFocus
        />
        
        <PhoneInput
          label="Telefone"
          value={phone}
          onChange={setPhone}
          error={errors.phone}
        />

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-gray-700 font-medium hover:bg-gray-100 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-6 py-2 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:shadow-indigo-300"
          >
            Salvar
          </button>
        </div>
      </form>
    </BaseModal>
  );
};

export default AddPhoneModal;
