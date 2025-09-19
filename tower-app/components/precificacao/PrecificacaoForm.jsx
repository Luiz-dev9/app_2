import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Save } from "lucide-react";

const CATEGORIAS = ["produto", "servico", "consultoria", "software", "outros"];

export default function PrecificacaoForm({ precificacao, projetos, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(precificacao || {
    projeto_id: "",
    produto_servico: "",
    custo_direto: "",
    custo_indireto: "",
    margem_desejada: "",
    preco_sugerido: "",
    preco_concorrencia: "",
    preco_final: "",
    volume_mensal: "",
    categoria: "",
    observacoes: ""
  });

  useEffect(() => {
    // Calcula o preço sugerido automaticamente
    const custoDireto = parseFloat(formData.custo_direto) || 0;
    const custoIndireto = parseFloat(formData.custo_indireto) || 0;
    const margem = parseFloat(formData.margem_desejada) || 0;

    if (custoDireto > 0 && margem > 0) {
      const custoTotal = custoDireto + custoIndireto;
      const precoSugerido = custoTotal * (1 + margem / 100);
      setFormData(prev => ({ ...prev, preco_sugerido: precoSugerido.toFixed(2) }));
    }
  }, [formData.custo_direto, formData.custo_indireto, formData.margem_desejada]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalData = {};
    for (const key in formData) {
      if (['custo_direto', 'custo_indireto', 'margem_desejada', 'preco_sugerido', 'preco_concorrencia', 'preco_final', 'volume_mensal'].includes(key)) {
        finalData[key] = parseFloat(formData[key]) || null;
      } else {
        finalData[key] = formData[key];
      }
    }
    onSubmit(finalData);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mb-8"
    >
      <Card className="shadow-xl border-0">
        <CardHeader className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-t-lg">
          <div className="flex justify-between items-center">
            <CardTitle className="text-xl">
              {precificacao ? "Editar Precificação" : "Nova Precificação"}
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={onCancel} className="text-white hover:bg-white/20">
              <X className="w-5 h-5" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="produto_servico">Produto/Serviço*</Label>
                <Input
                  id="produto_servico"
                  value={formData.produto_servico}
                  onChange={(e) => handleChange("produto_servico", e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="projeto_id">Projeto Associado</Label>
                <Select value={formData.projeto_id || ""} onValueChange={(value) => handleChange("projeto_id", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um projeto" />
                  </SelectTrigger>
                  <SelectContent>
                    {projetos.map(proj => (
                      <SelectItem key={proj.id} value={proj.id}>
                        {proj.nome_projeto}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="custo_direto">Custo Direto (R$)</Label>
                <Input type="number" step="0.01" id="custo_direto" value={formData.custo_direto} onChange={(e) => handleChange("custo_direto", e.target.value)} />
              </div>
              <div>
                <Label htmlFor="custo_indireto">Custo Indireto (R$)</Label>
                <Input type="number" step="0.01" id="custo_indireto" value={formData.custo_indireto} onChange={(e) => handleChange("custo_indireto", e.target.value)} />
              </div>
              <div>
                <Label htmlFor="margem_desejada">Margem Desejada (%)</Label>
                <Input type="number" step="0.1" id="margem_desejada" value={formData.margem_desejada} onChange={(e) => handleChange("margem_desejada", e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <Label htmlFor="preco_sugerido">Preço Sugerido (R$)</Label>
                    <Input type="number" step="0.01" id="preco_sugerido" value={formData.preco_sugerido} readOnly className="bg-slate-100" />
                </div>
                <div>
                    <Label htmlFor="preco_concorrencia">Preço Concorrência (R$)</Label>
                    <Input type="number" step="0.01" id="preco_concorrencia" value={formData.preco_concorrencia} onChange={(e) => handleChange("preco_concorrencia", e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="preco_final">Preço Final (R$)</Label>
                    <Input type="number" step="0.01" id="preco_final" value={formData.preco_final} onChange={(e) => handleChange("preco_final", e.target.value)} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <Label htmlFor="volume_mensal">Volume Mensal (unid.)</Label>
                    <Input type="number" id="volume_mensal" value={formData.volume_mensal} onChange={(e) => handleChange("volume_mensal", e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="categoria">Categoria</Label>
                    <Select value={formData.categoria || ""} onValueChange={(value) => handleChange("categoria", value)}>
                        <SelectTrigger><SelectValue placeholder="Selecione a categoria" /></SelectTrigger>
                        <SelectContent>
                            {CATEGORIAS.map(cat => (
                            <SelectItem key={cat} value={cat}>
                                {cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div>
              <Label htmlFor="observacoes">Observações</Label>
              <Textarea
                id="observacoes"
                value={formData.observacoes}
                onChange={(e) => handleChange("observacoes", e.target.value)}
                rows={3}
              />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancelar
              </Button>
              <Button type="submit" className="bg-green-600 hover:bg-green-700">
                <Save className="w-4 h-4 mr-2" />
                {precificacao ? "Atualizar" : "Salvar"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}