import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Calendar, DollarSign } from "lucide-react";

export default function RecentProjects({ projetos, isLoading }) {
  const statusColors = {
    planejamento: "bg-yellow-100 text-yellow-800",
    em_andamento: "bg-blue-100 text-blue-800", 
    pausado: "bg-orange-100 text-orange-800",
    concluido: "bg-green-100 text-green-800",
    cancelado: "bg-red-100 text-red-800"
  };

  if (isLoading) {
    return (
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-900">Projetos Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1,2,3].map(i => (
              <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-5 w-48" />
                  <Skeleton className="h-4 w-32" />
                </div>
                <Skeleton className="h-6 w-20" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-slate-900">Projetos Recentes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {projetos.map((projeto) => (
            <div key={projeto.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors duration-200">
              <div className="space-y-2 flex-1">
                <h3 className="font-semibold text-slate-900">{projeto.nome_projeto}</h3>
                <div className="flex items-center gap-4 text-sm text-slate-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {format(new Date(projeto.data_inicio), "dd/MM/yyyy", { locale: ptBR })}
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    R$ {(projeto.valor_proposta || 0).toLocaleString('pt-BR')}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Progress value={projeto.progresso || 0} className="flex-1" />
                  <span className="text-sm font-medium text-slate-600">{projeto.progresso || 0}%</span>
                </div>
              </div>
              <Badge className={`${statusColors[projeto.status]} border`}>
                {projeto.status?.replace('_', ' ')}
              </Badge>
            </div>
          ))}
          {projetos.length === 0 && (
            <div className="text-center py-8 text-slate-500">
              <p>Nenhum projeto encontrado</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}