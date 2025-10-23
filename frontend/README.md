# Sistema de Gerenciamento de Lista de Compras

Sistema para gerenciar listas de compras, permitindo aos usuários organizar itens a serem comprados de forma eficiente.

## Tecnologias

- React 18.3.1
- TypeScript 5.6.3
- Vite 5.4.11
- TailwindCSS 3.4.14
- React Router DOM 6.26.2
- TanStack Query 5.59.20
- Zustand 5.0.1
- React Hook Form 7.53.1
- Zod 3.23.8

## Estrutura do Projeto

```
src/
├── app/                    # Configuração da aplicação
│   ├── App.tsx            # Componente raiz
│   ├── main.tsx           # Ponto de entrada
│   ├── providers.tsx      # Provedores globais
│   └── router.tsx         # Configuração de rotas
├── core/                   # Componentes e lógica compartilhada
│   ├── components/        # Componentes genéricos
│   ├── contexts/          # Contextos globais
│   ├── constants/         # Constantes da aplicação
│   ├── lib/               # Configurações de bibliotecas
│   └── utils/             # Funções utilitárias
├── domain/                 # Domínios de negócio
├── pages/                  # Páginas da aplicação
│   └── layouts/           # Layouts compartilhados
└── assets/                 # Recursos estáticos
    └── styles/            # Estilos globais
```

## Instalação

```bash
npm install
```

## Configuração

1. Copie o arquivo `.env.example` para `.env`:
```bash
cp .env.example .env
```

2. Configure as variáveis de ambiente:
```
VITE_API_URL=http://localhost:3000
VITE_API_VERSION=v1
VITE_API_TIMEOUT=30000
```

## Desenvolvimento

```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173`

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Lint

```bash
npm run lint
```

## Arquitetura

### Roteamento

O sistema utiliza React Router DOM com lazy loading para otimização de performance. As rotas são organizadas hierarquicamente com layouts compartilhados.

### Autenticação

A autenticação é gerenciada através do contexto `AuthContext`, que fornece:
- Estado de autenticação
- Informações do usuário
- Funções de login/logout

### API

A comunicação com o backend é feita através de dois clientes Axios:
- `publicClient`: Para endpoints públicos (`/api/v1/external`)
- `authenticatedClient`: Para endpoints autenticados (`/api/v1/internal`)

### Estado

O gerenciamento de estado utiliza:
- React Context API para estado global
- TanStack Query para cache de dados do servidor
- Zustand para estado complexo (quando necessário)

## Funcionalidades Planejadas

1. Reconhecimento de imagem de produtos
2. Previsão de necessidades
3. Integração com eletrodomésticos inteligentes
4. Comparativo nutricional
5. Roteirização de compras
6. Detecção de desperdício
7. Assistente de decisão
8. Modo família
9. Integração com transporte
10. Histórico de satisfação
11. Modo orçamento limitado
12. Importação de receitas

## Contribuindo

Este projeto segue padrões rigorosos de arquitetura e documentação. Consulte a documentação de arquitetura antes de contribuir.

## Licença

Privado