# MyAds - App Ionic React com Google AdMob

⚡ **App Ionic React profissional com integração completa do Google AdMob para monetização mobile**

## 🚀 Quick Start

```bash
# 1. Instalar
npm install

# 2. Rodar em desenvolvimento
npm run dev

# 3. Abrir no navegador
http://localhost:5173
```

**Tempo de setup:** 5 minutos ⏱️

---

## 📚 Documentação

> 👉 **[Visite o Índice Completo →](INDEX.md)**

### 🆕 Primeira Vez?

Comece por um destes:

1. **[QUICK_START.md](QUICK_START.md)** - ⚡ Setup em 5 minutos
2. **[EXECUTIVE_SUMMARY.md](EXECUTIVE_SUMMARY.md)** - 📊 Visão geral
3. **[README_MYADS.md](README_MYADS.md)** - 📖 Documentação completa

### 💻 Desenvolvimento

- **[ADMOB_SETUP.md](ADMOB_SETUP.md)** - Configurar AdMob
- **[ADMOB_USAGE.md](ADMOB_USAGE.md)** - Como usar em código
- **[src/examples/](src/examples/AdMobExamples.tsx)** - Exemplos práticos
- **[IMC_APP_PROMPT.md](IMC_APP_PROMPT.md)** - Prompt reutilizável para gerar este app

### 📱 Publicação

- **[PUBLISHING_GUIDE.md](PUBLISHING_GUIDE.md)** - Publicar nas lojas
- **[TESTING_GUIDE.md](TESTING_GUIDE.md)** - Testes e validação

---

## ✨ Funcionalidades

✅ **Banner AdMob** no rodapé  
✅ **Botão vermelho** centralizado  
✅ **Vídeo reward** on-click  
✅ **Timer de 2 minutos** para repouso  
✅ **Hook React** customizado  
✅ **Serviço gerenciador**  
✅ **100% TypeScript**  
✅ **Production-ready**  

---

## 📁 Estrutura

```
MyAds/
├── 📚 Documentação/
│   ├── QUICK_START.md
│   ├── ADMOB_SETUP.md
│   ├── ADMOB_USAGE.md
│   ├── PUBLISHING_GUIDE.md
│   └── ...
├── 📱 Código/
│   ├── src/pages/Home.tsx
│   ├── src/services/AdMobService.ts
│   ├── src/hooks/useAdMob.ts
│   └── ...
└── 🧪 Testes/
    └── src/__tests__/
```

---

## 💻 Usando em Código

### Hook (Recomendado)

```typescript
import { useAdMob } from '../hooks/useAdMob';

const MyComponent = () => {
  const { showRewardVideoWithBannerHide } = useAdMob();
  
  return (
    <button onClick={() => showRewardVideoWithBannerHide()}>
      Assistir Vídeo
    </button>
  );
};
```

### Serviço

```typescript
import { admobService } from '../services/AdMobService';

await admobService.initialize();
await admobService.showBanner();
```

Veja [ADMOB_USAGE.md](ADMOB_USAGE.md) para mais detalhes.

---

## 👉 Prompt Reutilizável

- Abra **`IMC_APP_PROMPT.md`** na raiz do projeto.
- Copie o conteúdo da seção **Prompt** e use com um gerador de código ou assistente de IA.
- O prompt está preparado para gerar um app Ionic React com:
  - abas Home e Listagem
  - cálculo de IMC com peso e altura
  - resultado destacado e categoria de IMC
  - histórico persistente e botão Apagar com confirmação

---

## 🛠️ Comandos

```bash
# Desenvolvimento
npm run dev              # Web
npx cap run android      # Android
npx cap run ios          # iOS

# Testes
npm run test.unit        # Testes unitários
npm run test.e2e         # Testes E2E

# Build
npm run build            # Produção
npm run preview          # Testar build
```

---

## 📊 O que foi implementado

- ✅ 11+ arquivos de código
- ✅ 8 principais funções AdMob
- ✅ 800+ linhas de código profissional
- ✅ 8 arquivos de documentação
- ✅ 4+ exemplos práticos
- ✅ 100% tipado em TypeScript
- ✅ Testes inclusos
- ✅ Pronto para produção

Veja [IMPLEMENTATION_CHECKLIST.md](IMPLEMENTATION_CHECKLIST.md) para detalhes.

---

## 🎯 Tecnologias

- **React** 19.0.0
- **TypeScript** 5.9
- **Ionic** 8.5.0
- **Vite** (build)
- **Capacitor** 8.3.0
- **AdMob Plugin** (Capacitor Community)

---

## 📱 Suporte

### Plataformas

- ✅ Web (Desenvolvimento)
- ✅ Android
- ✅ iOS

### Navegadores

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari

---

## 🔒 Segurança

- ✅ IDs de teste pré-configurados
- ✅ Suporte a variáveis de ambiente
- ✅ Configuração centralizada
- ✅ Sem dados sensíveis expostos

---

## 📞 Precisa de Ajuda?

1. Leia [QUICK_START.md](QUICK_START.md)
2. Veja [ADMOB_USAGE.md](ADMOB_USAGE.md)
3. Procure em [src/examples/](src/examples/AdMobExamples.tsx)
4. Consulte [INDEX.md](INDEX.md) para navegação completa

---

## 📝 Links

- 📖 [Índice de Documentação](INDEX.md)
- 🚀 [Quick Start](QUICK_START.md)
- 📊 [Resumo Executivo](EXECUTIVE_SUMMARY.md)
- 📱 [Guia de Publicação](PUBLISHING_GUIDE.md)

---

## 🎉 Vamos começar!

```bash
npm install && npm run dev
```

Seu app estará em: **[http://localhost:5173](http://localhost:5173)** 🚀

---

**Versão:** 1.0.0  
**Licença:** MIT  
**Status:** ✅ Pronto para Produção  

Desenvolvido com ❤️ usando Ionic React e Google AdMob
