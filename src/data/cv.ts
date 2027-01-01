// Tout le contenu du CV est ici : modifie ce fichier, les pages se mettent à jour.
import type { ImageMetadata } from 'astro';
import avatar from '../assets/avatar.webp';

export type Facet = 'dev' | 'data';

export const profile = {
	name: 'Altior',
	headline: 'Développeur Elixir & data analyst', // titre de l'onglet et des moteurs de recherche
	location: 'Orléans, France',
	available: true, // affiche le badge « Disponible »
	avatar, // image dans src/assets/, optimisée automatiquement
	links: {
		email: 'thomas.rudl@pm.me',
		github: 'https://github.com/Altior1',
		linkedin: 'https://www.linkedin.com/in/thomas-rudloft',
	},
};

// Les deux faces de la carte. On arrive sur « dev » ; le lien ?profil=data ouvre directement l'autre face.
export const facets: Record<
	Facet,
	{
		label: string; // nom court (boutons)
		title: string;
		prompt: string; // invite du terminal
		command: string; // commande affichée avant le pitch
		pitch: string;
		skills: { group: string; icon: string; items: string[] }[];
	}
> = {
	dev: {
		label: 'Dev',
		title: 'Développeur Elixir / Phoenix',
		prompt: 'iex>',
		command: 'Altior.pitch()',
		pitch:
			"{:ok, Je conçois des applications web temps réel, robustes et maintenables avec Elixir, Phoenix et LiveView. J'aime les systèmes qui tiennent la charge et le code qui se lit facilement.}",
		skills: [
			{ group: 'Langages', icon: 'lucide:code-xml', items: ['Elixir', 'JavaScript'] },
			{ group: 'Écosystème', icon: 'lucide:layers', items: ['Phoenix', 'LiveView', 'Ecto'] },
			{ group: 'Données', icon: 'lucide:database', items: ['PostgreSQL', 'SQL'] },
			{ group: 'Outils', icon: 'lucide:wrench', items: ['Git', 'Docker', 'GitHub Actions'] },
		],
	},
	data: {
		label: 'Maths & Data',
		title: 'Data analyst · Formation mathématique',
		prompt: 'sql>',
		command: "SELECT pitch FROM profils WHERE facette = 'data';",
		// Texte proposé à partir de ton parcours : à réécrire avec tes mots.
		pitch:
			"J'aime transformer des données brutes en indicateurs clairs. Ma formation en mathématiques (prépa MPSI/MP, licence) m'apporte la rigueur pour analyser les données et les restituer de façon utile à la décision.",
		skills: [
			// À vérifier / compléter selon ce que tu maîtrises vraiment.
			{ group: 'Mathématiques', icon: 'lucide:sigma', items: ['Analyse', 'Algèbre linéaire', 'Probabilités', 'Statistiques'] },
			{ group: 'Bases de données', icon: 'lucide:database', items: ['SQL', 'PostgreSQL'] },
			{ group: 'Analyse & restitution', icon: 'lucide:chart-column', items: ['Power BI', 'Axon', "Nx", "Python"] },
		],
	},
};

export const experiences: {
	role: string;
	company: string;
	period: string;
	description: string;
	// Un point peut être lié à une face : { text: '…', facet: 'data' }. Il est alors mis en avant sur cette face.
	highlights: (string | { text: string; facet: Facet })[];
	stack: string[];
}[] = [
	{
		role: 'Développeur Elixir',
		company: 'Inter-Gestion',
		period: '2025 — Aujourd’hui',
		description: 'Développeur et data analyst.',
		highlights: [
			{ text: 'Développement d\'un intranet', facet: 'dev' },
			{ text: 'Mise en place d\'outils d\'analyse de données', facet: 'data' },
		],
		stack: ['Elixir', 'Phoenix', 'LiveView', 'PostgreSQL', 'Power BI'],
	},
	{
		role: 'alternant',
		company: 'Inter-Gestion',
		period: '2024 — 2025',
		description: 'Développeur et data analyst en alternance.',
		highlights: [
			'Participation à la création d\'un intranet'
		],
		stack: ['Elixir', 'Phoenix', 'LiveView', 'PostgreSQL', 'Power BI'],
	}

];

// image (facultatif) : importe une capture placée dans src/assets/, ex. `import shot from '../assets/projet.png'`
export const projects: { name: string; description: string; url?: string; image?: ImageMetadata; facet?: Facet; stack: string[] }[] = [
	{
		name: 'Ce CV',
		description: 'Site statique généré avec Astro.',
		stack: ['Astro'],
	},
];

// facet (facultatif) : la ligne est mise en avant sur cette face, atténuée sur l'autre.
export const education: { degree: string; school: string; period: string; facet?: Facet }[] = [
	{ degree: 'Formation CDA', school: 'M2I', period: '2025', facet: 'dev' },
	{ degree: 'IUT d\'informatique', school: 'Université d\'Orléans', period: '2018-2019', facet: 'dev' },
	{ degree: 'Licence de mathématiques', school: 'Université d\'Orléans', period: '2015-2018', facet: 'data' },
	{ degree: 'Prépa scientifique MPSI/MP', school: 'Lycée Pothier', period: '2013-2015', facet: 'data' }
];
