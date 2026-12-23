// O site tem duas versões com as mesmas páginas e os mesmos textos:
//   /...          convencional
//   /animado/...  com animações
// Cada arquivo de src/pages/[...versao]/ gera os dois endereços.
import { raiz } from './site';

export const caminhos = [{ params: { versao: undefined } }, { params: { versao: 'animado' } }];

const raizAnimada = `${raiz}animado/`;

/** Diz em qual versão a página está e monta links que continuam nela. */
export const versaoDe = (url: URL) => {
	const animado = `${url.pathname}/`.startsWith(raizAnimada);
	const inicio = animado ? raizAnimada : raiz;
	return { animado, rota: (pagina = '') => `${inicio}${pagina ? pagina + '/' : ''}` };
};
