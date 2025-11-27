#!/bin/bash
# Script de deploy automático para Azure Web App

echo "🚀 Iniciando deploy para Azure Web App..."

# Instalar dependências
echo "📦 Instalando dependências..."
npm install --production

# Verificar se há erros
if [ $? -ne 0 ]; then
    echo "❌ Erro ao instalar dependências!"
    exit 1
fi

echo "✅ Deploy concluído com sucesso!"

