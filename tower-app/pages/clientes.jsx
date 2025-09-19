import React, { useState, useEffect } from "react";
import { Cliente } from "@/entities/Cliente";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Filter } from "lucide-react";
import { AnimatePresence } from "framer-motion";

import ClienteForm from "../components/clientes/ClienteForm";
import ClienteCard from "../components/clientes/ClienteCard";
import ClienteFilters from "../components/clientes/ClienteFilters";

export default function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCliente, setEditingCliente] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({ segmento: "all", porte: "all", status: "all" });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadClientes();
  }, []);

  const loadClientes = async () => {
    setIsLoading(true);
    const data = await Cliente.list('-created_date');
    setClientes(data);
    setIsLoading(false);
  };

  const handleSubmit = async (clienteData) => {
    if (editingCliente) {
      await Cliente.update(editingCliente.id, clienteData);
    } else {
      await Cliente.create(clienteData);
    }
    setShowForm(false);
    setEditingCliente(null);
    loadClientes();
  };

  const handleEdit = (cliente) => {
    setEditingCliente(cliente);
    setShowForm(true);
  };

  const filteredClientes = clientes.filter(cliente => {
    const matchesSearch = cliente.nome_empresa?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cliente.contato_principal?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSegmento = filters.segmento === "all" || cliente.segmento === filters.segmento;
    const matchesPorte = filters.porte === "all" || cliente.porte === filters.porte;
    const matchesStatus = filters.status === "all" || cliente.status === filters.status;
    
    return matchesSearch && matchesSegmento && matchesPorte && matchesStatus;
  });

  return (
    <div className="p-6 md:p-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Gestão de Clientes</h1>
            <p className="text-slate-600 mt-1">Gerencie sua carteira de clientes empresariais</p>
          </div>
          <Button 
            onClick={() => {
              setEditingCliente(null);
              setShowForm(!showForm);
            }}
            className="bg-blue-600 hover:bg-blue-700 shadow-lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            Novo Cliente
          </Button>
        </div>

        <AnimatePresence>
          {showForm && (
            <ClienteForm
              cliente={editingCliente}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false);
                setEditingCliente(null);
              }}
            />
          )}
        </AnimatePresence>

        {/* Busca e Filtros */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Buscar por empresa ou contato..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <ClienteFilters filters={filters} onFilterChange={setFilters} />
          </div>
        </div>

        {/* Lista de Clientes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredClientes.map((cliente) => (
              <ClienteCard
                key={cliente.id}
                cliente={cliente}
                onEdit={handleEdit}
              />
            ))}
          </AnimatePresence>
        </div>

        {filteredClientes.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <p className="text-slate-500 text-lg">Nenhum cliente encontrado</p>
            <p className="text-slate-400">Tente ajustar os filtros ou adicione um novo cliente</p>
          </div>
        )}
      </div>
    </div>
  );
}