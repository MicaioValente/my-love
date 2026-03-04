// ❤️ CONFIGURAÇÃO DO SITE - EDITE AQUI SUAS INFORMAÇÕES ❤️

export const siteConfig = {
    // Data que vocês começaram a namorar (formato: ano, mês (0-11), dia)
    // IMPORTANTE: mês começa em 0 (janeiro = 0, fevereiro = 1, etc.)
    startDate: new Date(2025, 11, 6), // 6 de dezembro de 2025

    // Nome dela (opcional, pode usar em mensagens personalizadas)
    herName: "Amor",

    // Momentos da timeline - organizados cronologicamente pelas datas das fotos
    timelineMoments: [
        {
            id: 1,
            title: "Primeira conversa",
            text: "Eu não sabia… mas ali já tinha algo diferente.",
            image: "/photos/20251207_142439.jpg", // 7 de dezembro de 2025
        },
        {
            id: 2,
            title: "Primeiro encontro",
            text: "Eu fiquei nervoso.\nAí você sorriu… e eu fiquei em casa.",
            image: "/photos/20251212_185232.jpg", // 12 de dezembro de 2025
        },
        {
            id: 3,
            title: 'Primeiro "a gente"',
            text: 'Em algum momento deixou de ser "eu e você"…\ne virou "nós".',
            image: "/photos/20251221_154406.jpg", // 21 de dezembro de 2025
        },
        {
            id: 4,
            title: "Virada de Ano juntos",
            text: "O primeiro ano novo ao seu lado.\nQue venham muitos outros.",
            image: "/photos/20251231_222057.jpg", // 31 de dezembro de 2025
        },
        {
            id: 5,
            title: "O dia que eu senti segurança",
            text: "Você virou um lugar calmo dentro de mim.",
            image: "/photos/20260114_144941.jpg", // 14 de janeiro de 2026
        },
    ],

    // Fotos da galeria - todas as outras fotos em ordem cronológica
    galleryPhotos: [
        { id: 1, src: "/photos/20251213_224043.jpg", alt: "13 de dezembro" },
        { id: 2, src: "/photos/20251220_212423.jpg", alt: "20 de dezembro" },
        {
            id: 3,
            src: "/photos/20251227_083149.jpg",
            alt: "27 de dezembro - manhã",
        },
        {
            id: 4,
            src: "/photos/20251227_172400.jpg",
            alt: "27 de dezembro - tarde",
        },
        { id: 5, src: "/photos/20260103_150535.jpg", alt: "3 de janeiro" },
        { id: 6, src: "/photos/20260103_153140.jpg", alt: "3 de janeiro" },
        { id: 7, src: "/photos/20260104_163253.jpg", alt: "4 de janeiro" },
        { id: 8, src: "/photos/20260107_130620.jpg", alt: "7 de janeiro" },
        { id: 9, src: "/photos/20260107_130625.jpg", alt: "7 de janeiro" },
        { id: 10, src: "/photos/20260208_150152.jpg", alt: "8 de fevereiro" },
        { id: 11, src: "/photos/20260208_154953.jpg", alt: "8 de fevereiro" },
        { id: 12, src: "/photos/20260301_161336.jpg", alt: "1 de março" },
    ],

    // Cards de descobertas
    discoveries: [
        "Eu descobri que amor também é paz.",
        "Eu descobri que eu gosto do meu dia quando ele tem você.",
        "Eu descobri que você me faz querer ser melhor.",
        "Eu descobri que o pouco tempo não mede o tamanho do sentimento.",
    ],

    // Cápsula do futuro - coisas que você ainda quer viver com ela
    futureCapsule: [
        "Nossa primeira viagem juntos",
        "Um lugar especial que eu quero te levar",
        "Uma data que eu quero comemorar contigo",
        "Um sonho simples que eu quero realizar junto de você",
    ],

    // Música de fundo (coloque o arquivo em /public/music/)
    backgroundMusic: "/music/musix.mp3",
};
