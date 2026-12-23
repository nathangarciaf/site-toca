import type { ImageMetadata } from 'astro';
import academia from '../assets/fotos/academia.jpeg';
import acai from '../assets/fotos/acai.png';
import antigoFarol from '../assets/fotos/antigo-farol.jpg';
import aerea from '../assets/fotos/pousada-aerea.jpeg';
import barco from '../assets/fotos/passeio-de-barco.jpeg';
import cafe from '../assets/fotos/cafe-da-manha.png';
import canoa from '../assets/fotos/canoa.jpeg';
import fachada from '../assets/fotos/pousada-fachada-piscina.jpeg';
import fachada2 from '../assets/fotos/pousada-fachada-piscina-2.jpeg';
import internet from '../assets/fotos/internet.jpeg';
import jardim from '../assets/fotos/jardim.png';
import piscina from '../assets/fotos/piscina-vista.png';
import piscinaFlores from '../assets/fotos/piscina-flores.png';
import praia from '../assets/fotos/praia-boca-do-rio.jpeg';
import quiosque from '../assets/fotos/quiosque.jpeg';
import rede from '../assets/fotos/rede-jardim.jpg';
import surf1 from '../assets/fotos/surf-rodrigo-ceara.png';
import surf2 from '../assets/fotos/surf-2.png';
import surf3 from '../assets/fotos/surf-3.png';
import surf4 from '../assets/fotos/surf-4.png';
import tartarugas from '../assets/fotos/tartarugas.jpeg';
import varandaAzul from '../assets/fotos/varanda-azul-amarela.jpg';
import varandaLuminarias from '../assets/fotos/varanda-luminarias.jpg';

export interface Foto {
	src: ImageMetadata;
	alt: string;
	legenda?: string;
	credito?: string;
}

export const fotos = {
	rede: { src: rede, alt: 'Jardim da pousada visto da rede, com palmeiras e as portas de madeira nas paredes amarela e verde' },
	varandaLuminarias: { src: varandaLuminarias, alt: 'Varanda dos quartos com paredes verde, coral e azul, luminárias de palha e coqueiros ao lado' },
	varandaAzul: { src: varandaAzul, alt: 'Varanda dos quartos com paredes amarela, azul e coral sob o sol, com vista para os coqueiros' },
	aerea: { src: aerea, alt: 'Vista aérea da pousada, com a fachada colorida, coqueiros e o estacionamento coberto' },
	fachada: { src: fachada, alt: 'Varandas da pousada pintadas de amarelo, azul, verde e coral, com a piscina à frente' },
	praia: { src: praia, alt: 'Praia da Boca do Rio com ondas ao fundo e vegetação na areia', legenda: 'Praia da Boca do Rio' },
	surf1: { src: surf1, alt: 'Surfista dentro de um tubo em Regência', legenda: 'Boas ondas com o anfitrião Rodrigo Ceará' },
	quiosque: { src: quiosque, alt: 'Grupo de amigos à mesa no quiosque da pousada', legenda: 'Quiosque na beira da piscina' },
	piscina: { src: piscina, alt: 'Piscina da pousada vista do alto, com coqueiros ao redor' },
	barco: { src: barco, alt: 'Barco com visitantes de colete no rio', legenda: 'Passeio de barco' },
	cafe: { src: cafe, alt: 'Mesa do café da manhã com bolos e frutas, ao lado de pranchas de surfe', legenda: 'Café da manhã' },
	surf3: { src: surf3, alt: 'Surfista de prancha verde no alto de uma onda' },
	tartarugas: { src: tartarugas, alt: 'Praia com uma caixa do Projeto Tamar na areia, à espera da soltura de filhotes', legenda: 'Soltura de tartaruguinhas na praia no verão' },
	acai: { src: acai, alt: 'Pote de açaí com morangos, amoras e granola' },
	academia: { src: academia, alt: 'Hóspedes sorrindo na academia da pousada', legenda: 'Academia' },
	surf2: { src: surf2, alt: 'Surfista descendo uma onda em Regência' },
	canoa: { src: canoa, alt: 'Remadores em canoas havaianas entre as árvores do rio' },
	jardim: { src: jardim, alt: 'Jardim da pousada com palmeiras e as varandas ao lado' },
	fachada2: { src: fachada2, alt: 'Fachada colorida e piscina com cobertura de sombra' },
	internet: { src: internet, alt: 'Notebook no colo de um hóspede na varanda da pousada', legenda: 'Internet de alta qualidade' },
	surf4: { src: surf4, alt: 'Surfista com camiseta da Toca do Ceará caminhando na praia com a prancha' },
	piscinaFlores: { src: piscinaFlores, alt: 'Hóspede na beira da piscina, entre flores' },
} satisfies Record<string, Foto>;

// Foto de terceiros: fica fora da galeria da pousada e o crédito é obrigatório.
// https://commons.wikimedia.org/wiki/File:GustavoLouzada_FarolRegencia_Linhares_ES02_(39969616225).jpg
export const fotoFarol: Foto = {
	src: antigoFarol,
	alt: 'Cúpula do antigo farol de Regência, vermelha com o topo branco, no gramado em frente ao museu',
	credito: 'Foto: Gustavo Louzada/MTur',
};

export const todasAsFotos: Foto[] = Object.values(fotos);
