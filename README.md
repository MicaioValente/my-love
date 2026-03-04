# 💕 Nossa História - Site Surpresa para 3 Meses Juntos

Um site romântico, cinematográfico e interativo em Next.js para surpreender sua namorada nos 3 meses de namoro.

## ✨ Funcionalidades

- 🎬 **Abertura Cinematográfica**: Texto com fade como em filmes
- ⏰ **Contador de Tempo**: Mostra meses, dias, horas, minutos e segundos juntos
- 📸 **Galeria Interativa**: Com lightbox para ver fotos em tela cheia
- 📜 **Timeline de Momentos**: Seus momentos especiais em ordem cronológica
- 💌 **Carta com Animação**: Efeito de digitação para emocionar
- 🎵 **Música de Fundo**: Com controle de play/pause e mute
- 💫 **Cápsula do Futuro**: Sonhos e planos juntos
- 🎁 **Botão Surpresa**: Uma surpresa escondida no final

## 🚀 Como Usar

### 1. Instalar Dependências

```bash
npm install
```

### 2. Personalizar o Site

Edite o arquivo `src/config/siteConfig.ts`:

```typescript
export const siteConfig = {
    // Data que vocês começaram a namorar
    // IMPORTANTE: mês começa em 0 (janeiro = 0, dezembro = 11)
    startDate: new Date(2025, 11, 3), // 3 de dezembro de 2025

    // Nome dela
    herName: "Amor",

    // Seus momentos especiais
    timelineMoments: [
        {
            id: 1,
            title: "Primeira conversa",
            text: "Seu texto aqui...",
            image: "/photos/momento1.jpg",
        },
        // ... adicione mais momentos
    ],

    // Fotos da galeria
    galleryPhotos: [
        { id: 1, src: "/photos/galeria1.jpg", alt: "Descrição" },
        // ... adicione mais fotos
    ],

    // O que você descobriu
    discoveries: [
        "Eu descobri que amor também é paz.",
        // ... adicione mais descobertas
    ],

    // Planos para o futuro
    futureCapsule: [
        "Nossa primeira viagem juntos",
        // ... adicione mais sonhos
    ],
};
```

### 3. Adicionar suas Fotos

Substitua as imagens placeholder em `public/photos/`:

- `principal.jpg` - Foto principal da seção inicial
- `momento1.jpg` até `momento5.jpg` - Fotos da timeline
- `galeria1.jpg` até `galeria6.jpg` - Fotos da galeria

**Dica**: Use fotos em alta qualidade (recomendado 800x600 ou maior para timeline, quadradas para galeria)

### 4. Adicionar Música

Coloque um arquivo `background.mp3` em `public/music/`

### 5. Rodar o Projeto

```bash
npm run dev
```

Acesse `http://localhost:3000`

### 6. Fazer Deploy

Para colocar online (grátis):

**Vercel (recomendado):**

```bash
npm install -g vercel
vercel
```

**Ou via GitHub:**

1. Suba o projeto no GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Importe o repositório
4. Deploy automático!

## 📁 Estrutura do Projeto

```
my-love/
├── public/
│   ├── photos/          # Suas fotos aqui
│   └── music/           # Música de fundo
├── src/
│   ├── app/
│   │   ├── page.tsx     # Página principal
│   │   ├── layout.tsx   # Layout
│   │   └── globals.css  # Estilos globais
│   ├── components/      # Componentes React
│   │   ├── OpeningSection.tsx
│   │   ├── BeginningSection.tsx
│   │   ├── TimelineSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── DiscoverySection.tsx
│   │   ├── CounterSection.tsx
│   │   ├── LetterSection.tsx
│   │   ├── FutureCapsuleSection.tsx
│   │   ├── FinalSection.tsx
│   │   ├── SurpriseButton.tsx
│   │   └── MusicPlayer.tsx
│   └── config/
│       └── siteConfig.ts # ⭐ EDITE ESTE ARQUIVO
└── package.json
```

## 🎨 Tecnologias Utilizadas

- **Next.js 15** - Framework React
- **TailwindCSS** - Estilização
- **Framer Motion** - Animações
- **TypeScript** - Tipagem

## 💡 Dicas para Emocionar

1. **Escolha fotos com significado** - Momentos reais são mais emocionantes
2. **Personalize os textos** - Escreva do coração, com suas palavras
3. **Escolha uma música especial** - Algo que tenha a ver com vocês
4. **Adicione detalhes específicos** - Quanto mais pessoal, mais especial
5. **Surpreenda ela** - Envie o link em um momento especial

## ❤️ Feito com Amor

Este projeto foi criado para celebrar o amor. Customize à vontade e faça sua namorada se sentir a pessoa mais especial do mundo!

---

_"São só 3 meses… mas eu sinto que vivi um capítulo inteiro da minha vida com você."_
