# Toca do Ceará

Site da pousada Toca do Ceará (Regência, Linhares – ES), feito em Astro.

## Onde mexer

- Textos, contatos, nota do Booking, serviços, passeios e perguntas: `src/data/site.ts`
- Fotos e legendas: `src/data/fotos.ts` (arquivos em `src/assets/fotos/`)
- Páginas: `src/pages/[...versao]/`. Cada arquivo gera o endereço convencional (`/reservas/`) e o animado (`/animado/reservas/`).
- Cores e letras: `src/styles/global.css`
- Animações (só em `/animado/`): `src/styles/animacoes.css` e `src/scripts/animacoes.ts`. Quem liga "reduzir movimento" no aparelho vê o site parado.

`acomodacoes` está vazia de propósito, à espera de conteúdo.

## Publicar no GitHub Pages

1. Crie um repositório vazio no GitHub (no plano gratuito, ele precisa ser público).
2. Envie o projeto: `git remote add origin https://github.com/USUARIO/REPOSITORIO.git` e `git push -u origin master`.
3. Em **Settings > Pages > Source**, escolha **GitHub Actions**.
4. Em **Actions > Publicar no GitHub Pages**, clique em **Run workflow** (só na primeira vez).

A cada envio, `.github/workflows/deploy.yml` publica o site em
`https://USUARIO.github.io/REPOSITORIO/`. O endereço se ajusta sozinho ao nome do repositório.

Para usar domínio próprio, troque `site` e `base` em `astro.config.mjs` pelo domínio e por `/`.

## Antes de divulgar

Retire o `noindex` de `src/components/Cabeca.astro` para o site aparecer no Google.

## Comandos

- `npm run dev`: ambiente local
- `npm run build`: gera o site em `dist/`
