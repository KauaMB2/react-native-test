# Event Manager

Aplicativo de gerenciamento de eventos construído com React Native e Expo.

## 📋 Pré-requisitos

- Node.js
- npm
- Expo Go app instalado no celular

## 🚀 Como rodar o projeto

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:
```env
EXPO_PUBLIC_API_URL=http://SEU_IP_LOCAL:3000
```

**Importante**: Substitua `SEU_IP_LOCAL` pelo IP da sua máquina em que a API está rodando

### 3. Iniciar o app
```bash
npm start
```

### 4. Abrir no celular

- Escaneie o QR code com o app Expo Go

## 🛠️ Tecnologias

- React Native + Expo
- TypeScript
- TanStack Query
- React Hook Form + Zod

## 📱 Funcionalidades

- ✅ Criar eventos
- ✅ Editar eventos
- ✅ Deletar eventos
- ✅ Buscar eventos por título
- ✅ Validação de formulários
- ✅ Datas não podem ser anteriores à atual

## 📝 Scripts disponíveis
```bash
npm start          # Inicia o Expo
npm run android    # Abre no emulador Android
npm run ios        # Abre no emulador iOS
npm run web        # Abre no navegador
```