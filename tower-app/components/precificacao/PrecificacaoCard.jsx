import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit, DollarSign, Target, TrendingUp, BarChart, Tag } from "lucide-react";

export default function PrecificacaoCard({ precificacao, onEdit }) {
  const custoTotal = (precificacao.custo_direto || 0) + (precificacao.custo_indireto || 0);

  const categoriaCores = {
    produto: "text-blue-600 bg-blue-100",
    servico: "text-purple-600 bg-purple-100",
    consultoria: "text-green-600 bg-green-100",
    software: "text-indigo-600 bg-indigo-100",
    outros: "text-slate-600 bg-slate-100"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="h-full shadow-lg border-0 hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-lg text-slate-900">{precificacao.produto_servico}</CardTitle>
              <div className={`mt-2 inline-flex items-center gap-1.5 py-1 px-2.5 rounded-full text-xs font-medium ${categoriaCores[precificacao.categoria] || categoriaCores['outros']}`}>
                <Tag className="w-3 h-3" />
                {precificacao.categoria?.charAt(0).toUpperCase() + precificacao.categoria?.slice(1)}
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => onEdit(precificacao)} className="text-slate-400 hover:text-slate-600">
              <Edit className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-2">
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-slate-50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 text-slate-600 mb-1">
                        <DollarSign className="w-4 h-4" />
                        <p>Custo Total</p>
                    </div>
                    <p className="font-bold text-slate-900 text-lg">R$ {custoTotal.toFixed(2)}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 text-slate-600 mb-1">
                        <Target className="w-4 h-4" />
                        <p>Margem</p>
                    </div>
                    <p className="font-bold text-slate-900 text-lg">{precificacao.margem_desejada?.toFixed(1)}%</p>
                </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <div className="flex items-center gap-2 text-green-800 mb-1">
                    <TrendingUp className="w-4 h-4" />
                    <p className="font-semibold">Preço Final</p>
                </div>
                <p className="font-bold text-green-700 text-2xl">R$ {precificacao.preco_final?.toFixed(2)}</p>
            </div>

            {precificacao.preco_concorrencia && (
                <div className="flex items-center justify-between text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                        <BarChart className="w-4 h-4" />
                        <span>Preço Concorrência:</span>
                    </div>
                    <span className="font-medium">R$ {precificacao.preco_concorrencia.toFixed(2)}</span>
                </div>
            )}
            
            {precificacao.observacoes && (
            <p className="text-sm text-slate-500 bg-slate-50 p-3 rounded-lg border-l-4 border-green-200">
              {precificacao.observacoes}
            </p>
          )}

        </CardContent>
      </Card>
    </motion.div>
  );
}