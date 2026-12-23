// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

const provider = fontProviders.google();
/** @type {[string, ...string[]]} */
const subsets = ['latin'];

// No GitHub Actions, o endereço sai do nome do repositório:
// usuario/site-toca vira https://usuario.github.io/site-toca/
// Fora dele (ambiente local ou domínio próprio), o site fica na raiz.
const [dono, repositorio] = (process.env.GITHUB_REPOSITORY ?? '').toLowerCase().split('/');
const noGitHubPages = Boolean(dono && repositorio);
const naRaiz = !noGitHubPages || repositorio === `${dono}.github.io`;

export default defineConfig({
	site: noGitHubPages ? `https://${dono}.github.io` : 'https://www.tocadoceara.com.br',
	base: naRaiz ? '/' : `/${process.env.GITHUB_REPOSITORY?.split('/')[1]}`,
	integrations: [sitemap({ filter: (pagina) => !pagina.includes('/animado/') })],
	devToolbar: { enabled: false },
	fonts: [
		{ provider, subsets, name: 'Londrina Solid', cssVariable: '--fonte-londrina', weights: [400, 900], styles: ['normal'], fallbacks: ['sans-serif'] },
		{ provider, subsets, name: 'Figtree', cssVariable: '--fonte-figtree', weights: ['400 700'], styles: ['normal'], fallbacks: ['sans-serif'] },
	],
});
