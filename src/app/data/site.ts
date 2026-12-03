import type { IconName } from '../components/icon/icon-data';

export const SECTION_IDS = [
  'inicio',
  'funcionalidades',
  'fases',
  'como-funciona',
  'privacidade',
  'duvidas',
  'conheca',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export interface NavLink {
  id: SectionId;
  label: string;
}

export interface Feature {
  icon: IconName;
  title: string;
  text: string;
}

export interface CyclePhase {
  id: string;
  name: string;
  badge: string;
  summary: string;
  actions: string[];
}

export interface Step {
  number: string;
  title: string;
  text: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export const navLinks: NavLink[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'funcionalidades', label: 'Funcionalidades' },
  { id: 'fases', label: 'Fases' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'privacidade', label: 'Privacidade' },
  { id: 'duvidas', label: 'Dúvidas' },
];

export const features: Feature[] = [
  {
    icon: 'trendingUp',
    title: 'Cálculo inteligente',
    text: 'Comece no Modo Simples e evolua para o Modo Avançado, que calcula a média real dos seus últimos 6 ciclos.',
  },
  {
    icon: 'flower2',
    title: 'Fases em tempo real',
    text: 'Acompanhe Menstrual, Folicular, Ovulatória, Lútea e alertas de TPM no anel de progresso e na linha do tempo.',
  },
  {
    icon: 'calendarDays',
    title: 'Calendário completo',
    text: 'Visualize dias de menstruação, janela fértil, período de TPM e previsão do próximo ciclo em um só lugar.',
  },
  {
    icon: 'checkSquare',
    title: 'Rotina de autocuidado',
    text: 'Checklist interativo por fase com barra de progresso e liberdade para criar, editar ou excluir seus próprios cuidados.',
  },
  {
    icon: 'calendarHeart',
    title: 'Lembretes e datas especiais',
    text: 'Organize lembretes de Medicação, Consulta, Exame ou Geral, além de Datas Especiais com repetição anual e filtros.',
  },
  {
    icon: 'bellRing',
    title: 'Alertas antecipados',
    text: 'Notificações locais agendadas para 3 dias antes, 1 dia antes e no dia — com horário e frequência diária configuráveis.',
  },
  {
    icon: 'moonStar',
    title: 'Preferências e tema escuro',
    text: 'Registre alimentos, doces favoritos e sintomas comuns, e alterne entre o visual Blush claro e o Modo Escuro.',
  },
  {
    icon: 'shieldCheck',
    title: 'Privacidade e modo casal',
    text: 'Dados locais criptografados com SQLCipher e AES-256, conta Google/e-mail opcional e ajustes de compartilhamento.',
  },
];

export const cyclePhases: CyclePhase[] = [
  {
    id: 'menstrual',
    name: 'Menstrual',
    badge: 'Renovação e descanso',
    summary:
      'Início do ciclo. O painel exibe quantos dias faltam para terminar e prioriza conforto e recuperação.',
    actions: [
      'Beber água quente para aliviar cólicas',
      'Fazer compressa quente e alongamentos suaves',
      'Consumir alimentos ricos em ferro e descansar',
    ],
  },
  {
    id: 'follicular',
    name: 'Folicular',
    badge: 'Energia renovada',
    summary:
      'Fase pós-menstrual de maior disposição mental e física, ideal para retomar planos e novos hábitos.',
    actions: [
      'Praticar exercícios leves ou treino de força',
      'Planejar a semana e explorar atividades criativas',
      'Priorizar alimentos frescos e nutritivos',
    ],
  },
  {
    id: 'ovulation',
    name: 'Ovulatória',
    badge: 'Período fértil ativo',
    summary:
      'Pico de energia e janela fértil destacada no calendário e no painel, com notificações programadas.',
    actions: [
      'Aproveitar o pico de disposição física',
      'Cuidar da pele e manter boa hidratação',
      'Incluir vitamina C e antioxidantes na rotina',
    ],
  },
  {
    id: 'luteal',
    name: 'Lútea',
    badge: 'Ritmo mais introspectivo',
    summary:
      'Transição após a ovulação. O app ajuda a desacelerar o ritmo e cuidar da qualidade do sono.',
    actions: [
      'Meditar e organizar seu espaço pessoal',
      'Reduzir cafeína e excesso de sal',
      'Preferir carboidratos complexos para equilibrar energia',
    ],
  },
  {
    id: 'tpm',
    name: 'TPM',
    badge: 'Atenção redobrada',
    summary:
      'Nos últimos dias antes do próximo período, o painel ativa o aviso de TPM e sugere acolhimento.',
    actions: [
      'Tomar chá de camomila e banhos mornos',
      'Escrever em um diário e evitar gatilhos',
      'Priorizar momentos tranquilos e autocuidado',
    ],
  },
];

export const steps: Step[] = [
  {
    number: '01',
    title: 'Configure seu ciclo',
    text: 'Informe o início da última menstruação e a duração média do seu ciclo e fluxo — ou registre ciclos anteriores no histórico.',
  },
  {
    number: '02',
    title: 'Acompanhe no Painel',
    text: 'Veja a contagem regressiva do próximo período, o anel de progresso diário, o calendário colorido e marque "Já desceu?" em um toque.',
  },
  {
    number: '03',
    title: 'Cuide e receba alertas',
    text: 'Complete o checklist de cuidados da sua fase, personalize preferências e configure lembretes de saúde e datas especiais.',
  },
];

export const carePoints = [
  'Banco de dados local criptografado com SQLCipher e chaves protegidas em AES-256',
  'Controle para apagar todo o histórico e informações salvas a qualquer momento',
  'Notificações agendadas localmente no aparelho (3 dias antes, 1 dia antes e no dia)',
  'Autenticação opcional com E-mail ou Google e controles de compartilhamento para casal',
];

export const appSpecs = [
  'Android 7.0+ (API 24+)',
  'Kotlin & Jetpack Compose',
  'Criptografia SQLCipher',
  'Tema Claro e Escuro',
];

export const faqs: Faq[] = [
  {
    question: 'Como o Ela+ calcula as previsões do ciclo?',
    answer:
      'Quando você está começando (menos de 2 ciclos no histórico), o app usa o Modo Simples com a duração configurada por você. A partir de 2 ciclos registrados, ele ativa o Modo Avançado e calcula a média dos seus últimos 6 ciclos para refinar as previsões.',
  },
  {
    question: 'Os meus dados ficam protegidos?',
    answer:
      'Sim. No Android, o banco local Room é criptografado com SQLCipher e chave gerada via EncryptedSharedPreferences (AES-256). Você também pode limpar todos os dados diretamente nas Configurações quando quiser.',
  },
  {
    question: 'Quais tipos de lembretes posso criar?',
    answer:
      'Além dos alertas automáticos do ciclo (menstruação e período fértil com 3 dias de antecedência, 1 dia antes e no dia), você pode cadastrar lembretes de Medicação, Consulta, Exame ou Geral, além de Datas Especiais com repetição anual.',
  },
  {
    question: 'O aplicativo funciona com tema escuro e personalização?',
    answer:
      'Sim. Nas Configurações você ativa o Tema Escuro, escolhe o horário da primeira notificação e quantas vezes deseja ser notificada por dia, além de cadastrar alimentos, doces favoritos e sintomas comuns em Preferências.',
  },
  {
    question: 'O Ela+ substitui acompanhamento médico?',
    answer:
      'Não. O Ela+ é um aplicativo de apoio à organização pessoal, previsões de ciclo e bem-estar. Ele não realiza diagnósticos e não substitui consultas ou orientações de profissionais de saúde.',
  },
];

export const links = {
  project: 'https://github.com/Saullo-Programador/App_ElaMais',
  feedbackEmail: 'mailto:saullo.programador@gmail.com?subject=Feedback%20-%20Ela%2B',
};
