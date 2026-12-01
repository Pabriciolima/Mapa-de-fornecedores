# Rede VW Brasil — Mapa Interativo de Concessionárias

MVP React + TypeScript + Vite de busca, mapa e contatos da rede de concessionárias Volkswagen no Brasil.

## Executar

```bash
npm install
npm run dev
```

## Compilar para produção

```bash
npm run build
```

Saída estática: `dist/`. Ideal para Cloudflare Pages (build command: `npm run build`).

## Funcionalidades

- Busca textual e filtros por região, UF e segmento
- Mapa SVG interativo com alternativa visual caso o GeoJSON remoto não carregue
- Cards com telefone, cópia, WhatsApp quando confirmado e Google Maps
- Animações com Framer Motion
- Importação experimental de candidatos do Google Places API (New)

**Atenção:** Base inicial demonstrativa e parcial. Telefones, endereços, credenciamento e vinculação à rede devem ser conferidos antes de uso comercial. Google Places requer chave própria e faturamento no Google Cloud; para produção, proteja a chave em um backend e valide os resultados, em vez de expor a chave ao navegador.
