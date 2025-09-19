import React, { useState, useEffect } from "react";
import { Cliente } from "@/entities/Cliente";
import { Projeto } from "@/entities/Projeto";
import { Precificacao } from "@/entities/Precificacao";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, Briefcase, Calculator, Target, DollarSign, BarChart3 } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

import MetricCard from "../components/dashboard/MetricCard";
import RecentProjects from "../components/dashboard/RecentProjects";
import ClientesPorSegmento from "../components/dashboard/ClientesPorSegmento";
import FaturamentoChart from "../components/dashboard/FaturamentoChart";

export default function Dashboard() {
  const [clientes, setClientes] = useState([]);
  const [projetos, setProjetos] = useState([]);
  const [precificacoes, setPrecificacoes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [clientesData, projetosData, precificacoesData] = await Promise.all([
        Cliente.list(),
        Projeto.list('-created_date'),
        Precificacao.list()
      ]);
      setClientes(clientesData);
      setProjetos(projetosData);
      setPrecificacoes(precificacoesData);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    }
    setIsLoading(false);
  };

  const calculateMetrics = () => {
    const clientesAtivos = clientes.filter(c => c.status === 'ativo').length;
    const projetosAtivos = projetos.filter(p => p.status === 'em_andamento').length;
    const faturamentoTotal = projetos.reduce((sum, p) => sum + (p.valor_proposta || 0), 0);
    const margemMedia = precificacoes.length > 0 
      ? precificacoes.reduce((sum, p) => sum + (p.margem_desejada || 0), 0) / precificacoes.length 
      : 0;

    return {
      clientesAtivos,
      projetosAtivos,
      faturamentoTotal,
      margemMedia
    };
  };

  const metrics = calculateMetrics();

  return (
    <div className="p-6 md:p-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Dashboard Executivo</h1>
              <p className="text-slate-600">Visão geral do desempenho dos negócios</p>
            </div>
          </div>
          <p className="text-sm text-slate-500">
            Atualizado em {format(new Date(), "dd 'de' MMMM 'de' yyyy 'às' HH:mm", { locale: ptBR })}
          </p>
        </div>

        {/* Métricas principais */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Clientes Ativos"
            value={metrics.clientesAtivos}
            icon={Users}
            color="blue"
            trend="+12% este mês"
            isLoading={isLoading}
          />
          <MetricCard
            title="Projetos Ativos"
            value={metrics.projetosAtivos}
            icon={Briefcase}
            color="green"
            trend="+8% este mês"
            isLoading={isLoading}
          />
          <MetricCard
            title="Faturamento Total"
            value={`R$ ${(metrics.faturamentoTotal / 1000000).toFixed(1)}M`}
            icon={DollarSign}
            color="purple"
            trend="+15% este ano"
            isLoading={isLoading}
          />
          <MetricCard
            title="Margem Média"
            value={`${metrics.margemMedia.toFixed(1)}%`}
            icon={Target}
            color="orange"
            trend="+2.3% otimização"
            isLoading={isLoading}
          />
        </div>

        {/* Gráficos e análises */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <FaturamentoChart projetos={projetos} isLoading={isLoading} />
          </div>
          <div>
            <ClientesPorSegmento clientes={clientes} isLoading={isLoading} />
          </div>
        </div>

        {/* Projetos recentes */}
        <RecentProjects projetos={projetos.slice(0, 5)} isLoading={isLoading} />
      </div>
    </div>
  );
}