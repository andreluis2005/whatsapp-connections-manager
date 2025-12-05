import React, { useState, useMemo } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import useLocalStorage from '../hooks/useLocalStorage';
import { Connection, ConnectionStatus } from '../types';
import { generateUUID } from '../utils/generateUUID';
import { STORAGE_KEY, STATUS_OPTIONS, PAGE_SIZE_OPTIONS } from '../constants';

// Components
import AddPhoneModal from '../components/Modal/AddPhoneModal';
import ConfirmPhoneModal from '../components/Modal/ConfirmPhoneModal';
import PhoneTable from '../components/Table/PhoneTable';
import TablePagination from '../components/Table/TablePagination';
import TextInput from '../components/Inputs/TextInput';

type ModalStep = 'NONE' | 'ADD' | 'CONFIRM';

const ConnectionsPage: React.FC = () => {
  // --- State ---
  const [connections, setConnections] = useLocalStorage<Connection[]>(STORAGE_KEY, []);
  
  // Modal & Flow State
  const [modalStep, setModalStep] = useState<ModalStep>('NONE');
  const [tempData, setTempData] = useState<{ name: string; phone: string } | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Filters State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[1]); // Default 10

  // --- Actions ---

  // Open Add Modal
  const handleOpenAdd = () => {
    setTempData(null);
    setEditingId(null);
    setModalStep('ADD');
  };

  // Step 1: User clicks Save on Add/Edit Modal
  const handleSaveDraft = (name: string, phone: string) => {
    setTempData({ name, phone });
    setModalStep('CONFIRM');
  };

  // Step 2: User confirms the phone number
  const handleConfirm = () => {
    if (!tempData) return;

    if (editingId) {
      // Edit Mode
      setConnections((prev) => 
        prev.map(item => 
          item.id === editingId 
            ? { ...item, name: tempData.name, phone: tempData.phone, lastUpdated: new Date().toISOString() } 
            : item
        )
      );
    } else {
      // Create Mode
      const newConnection: Connection = {
        id: generateUUID(),
        name: tempData.name,
        phone: tempData.phone,
        status: ConnectionStatus.REGISTERING, // Default status
        lastUpdated: new Date().toISOString(),
        isDefault: connections.length === 0, // First one is default
      };
      setConnections((prev) => [newConnection, ...prev]);
    }

    // Reset UI
    setModalStep('NONE');
    setTempData(null);
    setEditingId(null);
  };

  // Step 2 Alternate: User clicks "No, edit"
  const handleBackToEdit = () => {
    setModalStep('ADD');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta conexão?')) {
      setConnections((prev) => prev.filter(c => c.id !== id));
      // If we deleted the default, make the first available the new default (optional logic)
      if (connections.find(c => c.id === id)?.isDefault && connections.length > 1) {
         // Logic to set new default could go here
      }
    }
  };

  const handleEdit = (connection: Connection) => {
    setEditingId(connection.id);
    setTempData({ name: connection.name, phone: connection.phone });
    setModalStep('ADD');
  };

  const handleSetDefault = (id: string) => {
    setConnections((prev) => 
      prev.map(c => ({
        ...c,
        isDefault: c.id === id
      }))
    );
  };

  // --- Computed Data (Filtering & Pagination) ---

  const filteredData = useMemo(() => {
    return connections.filter(item => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.phone.includes(searchTerm);
      const matchesStatus = statusFilter === '' || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [connections, searchTerm, statusFilter]);

  const totalPages = Math.ceil(filteredData.length / pageSize);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  // Adjust current page if filter reduces results drastically
  if (currentPage > totalPages && totalPages > 0) {
    setCurrentPage(totalPages);
  }

  // --- Render ---

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
               <Filter size={20} />
             </div>
             <h1 className="text-2xl font-bold tracking-tight text-gray-900">Conexões</h1>
          </div>
          
          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300 transform active:scale-95"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">Adicionar WhatsApp</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Filters Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-6 justify-between items-end md:items-center">
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            {/* Search */}
            <div className="relative w-full sm:w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Buscar por nome ou telefone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2.5 w-full rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white"
              />
            </div>

            {/* Status Filter */}
            <div className="w-full sm:w-48">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white appearance-none cursor-pointer"
                style={{ backgroundImage: 'none' }} // Removing default arrow for custom styling if needed, keeping simple for now
              >
                {STATUS_OPTIONS.map(opt => (
                  <option key={opt.label} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="flex flex-col shadow-xl shadow-gray-200/50 rounded-2xl bg-white">
          <PhoneTable 
            data={paginatedData} 
            onDelete={handleDelete}
            onEdit={handleEdit}
            onSetDefault={handleSetDefault}
          />
          
          <TablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredData.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
          />
        </div>
      </main>

      {/* Modals */}
      <AddPhoneModal 
        isOpen={modalStep === 'ADD'}
        onClose={() => setModalStep('NONE')}
        onSave={handleSaveDraft}
        initialData={tempData}
      />

      <ConfirmPhoneModal
        isOpen={modalStep === 'CONFIRM'}
        phone={tempData?.phone || ''}
        onCancel={handleBackToEdit}
        onConfirm={handleConfirm}
      />
    </div>
  );
};

export default ConnectionsPage;
