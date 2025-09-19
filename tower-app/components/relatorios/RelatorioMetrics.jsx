
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, Briefcase, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function RelatorioMetrics({ projetos, clientes, isLoading }) {
  const calculateMetrics = () => {
    const projetosConcluidos = projetos.filter(p => p.status === 'concluido').length;
    const projetosAtivos = projetos.filter(p => p.status === 'em_andamento').length;
    const clientesAtivos = clientes.filter(c => c.status === 'ativo').length;
    const faturamentoTotal = projetos.reduce((sum, p) => sum + (p.valor_proposta || 0), 0);

    return {
      projetosConcluidos,
      projetosAtivos,
      clientesAtivos,
      faturamentoTotal
    };
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map(i => (
          <Card key={i} className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className="space-y-3">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-8 w-16" />
                </div>
                <Skeleton className="w-12 h-12 rounded-xl" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const metrics = calculateMetrics();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-50 to-blue-100">
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-blue-700 mb-2">Projetos Ativos</p>
              <p className="text-3xl font-bold text-blue-900">{metrics.projetosAtivos}</p>
            </div>
            <div className="p-3 rounded-xl bg-blue-200">
              <Briefcase className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0 bg-gradient-to-br from-green-50 to-green-100">
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-green-700 mb-2">Projetos Concluídos</p>
              <p className="text-3xl font-bold text-green-900">{metrics.projetosConcluidos}</p>
            </div>
            <div className="p-3 rounded-xl bg-green-200">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0 bg-gradient-to-br from-purple-50 to-purple-100">
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-purple-700 mb-2">Clientes Ativos</p>
              <p className="text-3xl font-bold text-purple-900">{metrics.clientesAtivos}</p>
            </div>
            <div className="p-3 rounded-xl bg-purple-200">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0 bg-gradient-to-br from-orange-50 to-orange-100">
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-orange-700 mb-2">Faturamento</p>
              <p className="text-2xl font-bold text-orange-900">
                R$ {(metrics.faturamentoTotal / 1000000).toFixed(1)}M
              </p>
            </div>
            <div className="p-3 rounded-xl bg-orange-200">
              <Calendar className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
