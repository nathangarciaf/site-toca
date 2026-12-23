# Toca do Ceará

Site da pousada Toca do Ceará (Regência, Linhares – ES), feito em Astro.

Há duas versões de design, com o mesmo conteúdo, publicadas juntas:

- `/a/`: Horizonte (hotel boutique)
- `/b/`: Fachada (surfhouse colorida)

## Onde mexer

- Textos, contatos, nota do Booking, serviços e perguntas: `src/data/site.ts`
- Fotos e legendas: `src/data/fotos.ts` (arquivos em `src/assets/fotos/`)
- Páginas de cada versão: `src/pages/a/` e `src/pages/b/`
- Estilo de cada versão: `src/styles/a.css` e `src/styles/b.css`

`acomodacoes` e `o-que-fazer` estão vazias de propósito, à espera de conteúdo.

## Publicar no GitHub Pages

1. Crie um repositório vazio no GitHub (no plano gratuito, ele precisa ser público).
2. Envie o projeto: `git remote add origin https://github.com/USUARIO/REPOSITORIO.git` e `git push -u origin master`.
3. Em **Settings > Pages > Source**, escolha **GitHub Actions**.
4. Em **Actions > Publicar no GitHub Pages**, clique em **Run workflow** (só na primeira vez).

A cada envio, `.github/workflows/deploy.yml` publica o site em
`https://USUARIO.github.io/REPOSITORIO/`. O endereço se ajusta sozinho ao nome do repositório.

Para usar domínio próprio, troque `site` e `base` em `astro.config.mjs` pelo domínio e por `/`.

## Se um dia ficar só uma versão

1. Mover as páginas da versão escolhida para `src/pages/` e ajustar `rota()` em `src/data/site.ts`.
2. Apagar a outra versão (páginas, layout, estilo, componentes) e a página de escolha.
3. Retirar o `noindex` de `src/components/comum/Cabeca.astro`.

## Comandos

- `npm run dev`: ambiente local
- `npm run build`: gera o site em `dist/`
