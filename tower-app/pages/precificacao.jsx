import React, { useState, useEffect } from "react";
import { Precificacao } from "@/entities/Precificacao";
import { Projeto } from "@/entities/Projeto";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calculator, Plus, Search, TrendingUp } from "lucide-react";
import { AnimatePresence } from "framer-motion";

import PrecificacaoForm from "../components/precificacao/PrecificacaoForm";
import PrecificacaoCard from "../components/precificacao/PrecificacaoCard";
import CalculadoraPreco from "../components/precificacao/CalculadoraPreco";

export default function PrecificacaoPage() {
  const [precificacoes, setPrecificacoes] = useState([]);
  const [projetos, setProjetos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showCalculadora, setShowCalculadora] = useState(false);
  const [editingPrecificacao, setEditingPrecificacao] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    const [precificacoesData, projetosData] = await Promise.all([
      Precificacao.list('-created_date'),
      Projeto.list()
    ]);
    setPrecificacoes(precificacoesData);
    setProjetos(projetosData);
    setIsLoading(false);
  };

  const handleSubmit = async (precificacaoData) => {
    if (editingPrecificacao) {
      await Precificacao.update(editingPrecificacao.id, precificacaoData);
    } else {
      await Precificacao.create(precificacaoData);
    }
    setShowForm(false);
    setEditingPrecificacao(null);
    loadData();
  };

  const handleEdit = (precificacao) => {
    setEditingPrecificacao(precificacao);
    setShowForm(true);
  };

  const filteredPrecificacoes = precificacoes.filter(prec =>
    prec.produto_servico?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 md:p-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
              <Calculator className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Sistema de Precificação</h1>
              <p className="text-slate-600">MDM - Método de Decisão de Margem</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button 
              variant="outline"
              onClick={() => setShowCalculadora(!showCalculadora)}
              className="shadow-sm"
            >
              <TrendingUp className="w-5 h-5 mr-2" />
              Calculadora
            </Button>
            <Button 
              onClick={() => {
                setEditingPrecificacao(null);
                setShowForm(!showForm);
              }}
              className="bg-green-600 hover:bg-green-700 shadow-lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nova Precificação
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {showCalculadora && (
            <CalculadoraPreco onClose={() => setShowCalculadora(false)} />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showForm && (
            <PrecificacaoForm
              precificacao={editingPrecificacao}
              projetos={projetos}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false);
                setEditingPrecificacao(null);
              }}
            />
          )}
        </AnimatePresence>

        {/* Busca */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Buscar por produto ou serviço..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Lista de Precificações */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredPrecificacoes.map((precificacao) => (
              <PrecificacaoCard
                key={precificacao.id}
                precificacao={precificacao}
                onEdit={handleEdit}
              />
            ))}
          </AnimatePresence>
        </div>

        {filteredPrecificacoes.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <p className="text-slate-500 text-lg">Nenhuma precificação encontrada</p>
            <p className="text-slate-400">Comece criando sua primeira análise de preços</p>
          </div>
        )}
      </div>
    </div>
  );
}