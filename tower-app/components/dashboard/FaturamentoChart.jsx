import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import { format, subMonths, startOfMonth } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function FaturamentoChart({ projetos, isLoading }) {
  const generateChartData = () => {
    const data = [];
    for (let i = 5; i >= 0; i--) {
      const month = startOfMonth(subMonths(new Date(), i));
      const monthProjects = projetos.filter(p => {
        const projectDate = new Date(p.data_inicio);
        return projectDate.getMonth() === month.getMonth() && 
               projectDate.getFullYear() === month.getFullYear();
      });
      
      const faturamento = monthProjects.reduce((sum, p) => sum + (p.valor_proposta || 0), 0);
      
      data.push({
        mes: format(month, "MMM", { locale: ptBR }),
        faturamento: faturamento / 1000, // em milhares
        projetos: monthProjects.length
      });
    }
    return data;
  };

  if (isLoading) {
    return (
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-900">Faturamento dos Últimos 6 Meses</CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-64 w-full" />
        </CardContent>
      </Card>
    );
  }

  const data = generateChartData();

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-slate-900">Faturamento dos Últimos 6 Meses</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="mes" 
              stroke="#64748b"
              tick={{ fill: '#64748b' }}
            />
            <YAxis 
              stroke="#64748b"
              tick={{ fill: '#64748b' }}
              tickFormatter={(value) => `R$ ${value}K`}
            />
            <Tooltip 
              formatter={(value, name) => [
                name === 'faturamento' ? `R$ ${(value * 1000).toLocaleString('pt-BR')}` : value,
                name === 'faturamento' ? 'Faturamento' : 'Projetos'
              ]}
              labelStyle={{ color: '#0f172a' }}
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
            />
            <Bar 
              dataKey="faturamento" 
              fill="url(#gradient)"
              radius={[4, 4, 0, 0]}
            />
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}