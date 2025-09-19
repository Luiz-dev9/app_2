import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, Mail, Phone, MapPin, Edit, TrendingUp } from "lucide-react";

export default function ClienteCard({ cliente, onEdit }) {
  const statusColors = {
    prospeccao: "bg-yellow-100 text-yellow-800 border-yellow-200",
    proposta: "bg-blue-100 text-blue-800 border-blue-200",
    ativo: "bg-green-100 text-green-800 border-green-200",
    inativo: "bg-gray-100 text-gray-800 border-gray-200",
    encerrado: "bg-red-100 text-red-800 border-red-200"
  };

  const segmentoIcons = {
    tecnologia: "💻",
    varejo: "🛍️",
    industria: "🏭",
    servicos: "🔧",
    financeiro: "💰",
    saude: "🏥",
    educacao: "📚",
    agronegocio: "🌾",
    outros: "📊"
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
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg flex items-center justify-center">
                <span className="text-lg">{segmentoIcons[cliente.segmento] || "📊"}</span>
              </div>
              <div>
                <CardTitle className="text-lg text-slate-900">{cliente.nome_empresa}</CardTitle>
                <p className="text-sm text-slate-500 capitalize">{cliente.segmento?.replace('_', ' ')}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => onEdit(cliente)} className="text-slate-400 hover:text-slate-600">
              <Edit className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <Badge className={`${statusColors[cliente.status]} border font-medium`}>
              {cliente.status?.charAt(0).toUpperCase() + cliente.status?.slice(1)}
            </Badge>
            <Badge variant="outline" className="text-slate-600">
              {cliente.porte?.charAt(0).toUpperCase() + cliente.porte?.slice(1)}
            </Badge>
          </div>

          {cliente.faturamento_anual && (
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <TrendingUp className="w-4 h-4" />
              <span>R$ {cliente.faturamento_anual.toLocaleString('pt-BR')}/ano</span>
            </div>
          )}

          <div className="space-y-2">
            {cliente.contato_principal && (
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Building2 className="w-4 h-4" />
                <span>{cliente.contato_principal}</span>
              </div>
            )}
            {cliente.email && (
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Mail className="w-4 h-4" />
                <span className="truncate">{cliente.email}</span>
              </div>
            )}
            {cliente.telefone && (
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Phone className="w-4 h-4" />
                <span>{cliente.telefone}</span>
              </div>
            )}
            {cliente.endereco && (
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4" />
                <span className="truncate">{cliente.endereco}</span>
              </div>
            )}
          </div>

          {cliente.observacoes && (
            <p className="text-sm text-slate-500 bg-slate-50 p-3 rounded-lg border-l-4 border-blue-200">
              {cliente.observacoes}
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}