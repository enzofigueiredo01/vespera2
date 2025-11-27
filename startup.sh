#!/bin/bash
# Script de inicialização para Azure Web App (Linux)

echo "🚀 Iniciando aplicação Véspera..."

# Instalar dependências se necessário
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install --production
fi

# Iniciar aplicação
echo "✅ Iniciando servidor Node.js..."
node server.js

