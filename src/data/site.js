import {
  Bell,
  CalendarDays,
  ClipboardList,
  Flower2,
  Heart,
  Users,
} from 'lucide-react';

export const SECTION_IDS = [
  'inicio',
  'funcionalidades',
  'como-funciona',
  'privacidade',
  'conheca',
];

export const navLinks = [
  { id: 'inicio', label: 'Início' },
  { id: 'funcionalidades', label: 'Funcionalidades' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'privacidade', label: 'Privacidade' },
];

export const features = [
  {
    icon: CalendarDays,
    title: 'Ciclo inteligente',
    text: 'Visualize seu ciclo e acompanhe previsões com base no seu histórico.',
  },
  {
    icon: Flower2,
    title: 'Fases do ciclo',
    text: 'Entenda as etapas do ciclo e conheça melhor as mudanças do seu corpo.',
  },
  {
    icon: Bell,
    title: 'Lembretes personalizados',
    text: 'Receba lembretes para acompanhar datas importantes e sua rotina.',
  },
  {
    icon: Heart,
    title: 'Autocuidado',
    text: 'Encontre sugestões de cuidado e bem-estar para cada momento.',
  },
  {
    icon: Users,
    title: 'Cuidado compartilhado',
    text: 'Compartilhe informações e permita que seu parceiro participe dos cuidados.',
  },
  {
    icon: ClipboardList,
    title: 'Organização pessoal',
    text: 'Organize exames, medicamentos, aniversários e compromissos importantes.',
  },
];

export const steps = [
  {
    number: '01',
    title: 'Registre',
    text: 'Adicione as informações do seu ciclo.',
  },
  {
    number: '02',
    title: 'Acompanhe',
    text: 'Consulte o calendário e as fases do ciclo.',
  },
  {
    number: '03',
    title: 'Cuide de você',
    text: 'Use lembretes e conteúdos como apoio à sua rotina.',
  },
];

export const carePoints = [
  'Acompanhamento em um só lugar',
  'Lembretes para sua rotina',
  'Informação para conhecer seu ciclo',
];

export const links = {
  project: 'https://github.com/Saullo-Programador/App_ElaMais',
};
