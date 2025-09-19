import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ClientesPorSegmento({ clientes, isLoading }) {
  const getSegmentoData = () => {
    const segmentos = {};
    clientes.forEach(cliente => {
      segmentos[cliente.segmento] = (segmentos[cliente.segmento] || 0) + 1;
    });
    return Object.entries(segmentos)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 6);
  };

  const segmentColors = [
    "bg-blue-100 text-blue-800",
    "bg-green-100 text-green-800", 
    "bg-purple-100 text-purple-800",
    "bg-orange-100 text-orange-800",
    "bg-pink-100 text-pink-800",
    "bg-indigo-100 text-indigo-800"
  ];

  if (isLoading) {
    return (
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-900">Clientes por Segmento</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1,2,3,4].map(i => (
              <div key={i} className="flex items-center justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-8" />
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
        <CardTitle className="text-xl font-bold text-slate-900">Clientes por Segmento</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {getSegmentoData().map(([segmento, count], index) => (
            <div key={segmento} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${segmentColors[index]?.split(' ')[0]?.replace('bg-', 'from-')} to-${segmentColors[index]?.split(' ')[0]?.replace('bg-', '').replace('100', '200')}`} />
                <span className="font-medium text-slate-700 capitalize">
                  {segmento?.replace('_', ' ')}
                </span>
              </div>
              <span className="font-semibold text-slate-900">{count}</span>
            </div>
          ))}
          {clientes.length === 0 && (
            <div className="text-center py-4 text-slate-500">
              <p>Nenhum cliente encontrado</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}