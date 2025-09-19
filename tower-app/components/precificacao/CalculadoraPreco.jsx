import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, Calculator, TrendingUp, DollarSign } from "lucide-react";

export default function CalculadoraPreco({ onClose }) {
  const [dados, setDados] = useState({
    custoDirecto: "",
    custoIndireto: "",
    margemDesejada: "",
    volumeMensal: ""
  });

  const [resultado, setResultado] = useState(null);

  const calcular = () => {
    const custoDireto = parseFloat(dados.custoDirecto) || 0;
    const custoIndireto = parseFloat(dados.custoIndireto) || 0;
    const margem = parseFloat(dados.margemDesejada) || 0;
    const volume = parseFloat(dados.volumeMensal) || 0;

    const custoTotal = custoDireto + custoIndireto;
    const precoSugerido = custoTotal * (1 + margem / 100);
    const receitaMensal = precoSugerido * volume;
    const lucroMensal = receitaMensal - (custoTotal * volume);

    setResultado({
      custoTotal,
      precoSugerido,
      receitaMensal,
      lucroMensal,
      margemRealizada: ((lucroMensal / receitaMensal) * 100) || 0
    });
  };

  const handleChange = (field, value) => {
    setDados(prev => ({ ...prev, [field]: value }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mb-8"
    >
      <Card className="shadow-2xl border-0">
        <CardHeader className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-t-lg">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Calculator className="w-6 h-6" />
              <CardTitle className="text-xl">Calculadora de Preços - MDM</CardTitle>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/20">
              <X className="w-5 h-5" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Inputs */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Parâmetros de Cálculo</h3>
              
              <div>
                <Label htmlFor="custoDireto">Custo Direto Unitário (R$)</Label>
                <Input
                  id="custoDireto"
                  type="number"
                  step="0.01"
                  value={dados.custoDirecto}
                  onChange={(e) => handleChange("custoDirecto", e.target.value)}
                  placeholder="Ex: 25.50"
                />
                <p className="text-sm text-slate-500 mt-1">Matéria-prima, mão de obra direta</p>
              </div>

              <div>
                <Label htmlFor="custoIndireto">Custo Indireto Unitário (R$)</Label>
                <Input
                  id="custoIndireto"
                  type="number"
                  step="0.01"
                  value={dados.custoIndireto}
                  onChange={(e) => handleChange("custoIndireto", e.target.value)}
                  placeholder="Ex: 8.75"
                />
                <p className="text-sm text-slate-500 mt-1">Administração, aluguel, energia</p>
              </div>

              <div>
                <Label htmlFor="margemDesejada">Margem Desejada (%)</Label>
                <Input
                  id="margemDesejada"
                  type="number"
                  step="0.1"
                  value={dados.margemDesejada}
                  onChange={(e) => handleChange("margemDesejada", e.target.value)}
                  placeholder="Ex: 35"
                />
                <p className="text-sm text-slate-500 mt-1">Margem de lucro desejada</p>
              </div>

              <div>
                <Label htmlFor="volumeMensal">Volume Mensal (unidades)</Label>
                <Input
                  id="volumeMensal"
                  type="number"
                  value={dados.volumeMensal}
                  onChange={(e) => handleChange("volumeMensal", e.target.value)}
                  placeholder="Ex: 1000"
                />
                <p className="text-sm text-slate-500 mt-1">Volume estimado de vendas</p>
              </div>

              <Button 
                onClick={calcular} 
                className="w-full bg-green-600 hover:bg-green-700"
                disabled={!dados.custoDirecto || !dados.margemDesejada}
              >
                <Calculator className="w-4 h-4 mr-2" />
                Calcular Preço
              </Button>
            </div>

            {/* Resultados */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Resultados da Análise</h3>
              
              {resultado ? (
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="w-5 h-5 text-blue-600" />
                      <h4 className="font-semibold text-blue-900">Custo Total Unitário</h4>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">
                      R$ {resultado.custoTotal.toFixed(2)}
                    </p>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <h4 className="font-semibold text-green-900">Preço Sugerido</h4>
                    </div>
                    <p className="text-3xl font-bold text-green-600">
                      R$ {resultado.precoSugerido.toFixed(2)}
                    </p>
                  </div>

                  {dados.volumeMensal && (
                    <>
                      <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-400">
                        <h4 className="font-semibold text-purple-900 mb-2">Receita Mensal</h4>
                        <p className="text-xl font-bold text-purple-600">
                          R$ {resultado.receitaMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </p>
                      </div>

                      <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-400">
                        <h4 className="font-semibold text-orange-900 mb-2">Lucro Mensal</h4>
                        <p className="text-xl font-bold text-orange-600">
                          R$ {resultado.lucroMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </p>
                        <p className="text-sm text-orange-700 mt-1">
                          Margem realizada: {resultado.margemRealizada.toFixed(1)}%
                        </p>
                      </div>
                    </>
                  )}

                  <div className="bg-slate-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-slate-900 mb-2">💡 Recomendações</h4>
                    <ul className="text-sm text-slate-700 space-y-1">
                      <li>• Compare com preços da concorrência</li>
                      <li>• Considere elasticidade da demanda</li>
                      <li>• Analise o valor percebido pelo cliente</li>
                      <li>• Teste diferentes pontos de preço</li>
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calculator className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">Preencha os campos ao lado para calcular o preço ideal</p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}