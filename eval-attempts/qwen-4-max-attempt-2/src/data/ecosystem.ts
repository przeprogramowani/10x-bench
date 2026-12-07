export interface EcosystemItem {
  name: string;
  category: string;
  description: string;
  url: string;
  urlLabel: string;
  icon: 'chart' | 'terminal' | 'rules' | 'sparkles';
  snippet?: string;
}

export const ECOSYSTEM: EcosystemItem[] = [
  {
    name: '10xBench.ai',
    category: 'Benchmark modeli AI',
    description:
      'Mierzymy i porównujemy LLM-y na prawdziwej pracy programistycznej. Wybieraj modele dla zespołu na podstawie danych, nie przeczucia.',
    url: 'https://10xbench.ai',
    urlLabel: '10xbench.ai',
    icon: 'chart',
  },
  {
    name: '10xCLI',
    category: 'Open source',
    description:
      'Skille, prompty i reguły z programu 10xDevs trafiają prosto do agenta AI, z którym pracujesz na co dzień — w formacie Twojego narzędzia.',
    url: 'https://github.com/przeprogramowani/10x-cli',
    urlLabel: 'GitHub',
    icon: 'terminal',
    snippet: 'npm install -g @przeprogramowani/10x-cli',
  },
  {
    name: '10xRules.ai',
    category: 'Produkt dla zespołów',
    description:
      'Buduj osobiste reguły AI w visual builderze i zarządzaj promptami zespołowymi na jednej platformie — z workflow draft/publish.',
    url: 'https://10xrules.ai',
    urlLabel: '10xrules.ai',
    icon: 'rules',
  },
  {
    name: 'Opanuj.AI',
    category: 'Edukacja o AI',
    description:
      'Warsztaty, podcast, blog i darmowe ebooki o sztucznej inteligencji. Praktyczna wiedza o AI, którą wdrożysz w codziennej pracy.',
    url: 'https://opanuj.ai',
    urlLabel: 'opanuj.ai',
    icon: 'sparkles',
  },
];