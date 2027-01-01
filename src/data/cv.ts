// Tout le contenu du CV est ici : modifie ce fichier, les pages se mettent à jour.
// Les valeurs entre [crochets] sont des exemples à remplacer.

export const profile = {
	name: 'Altior',
	title: 'Développeur Elixir / Phoenix',
	location: '[Ville, France]',
	available: true, // affiche le badge « Disponible »
	avatar: '/OIP.qJhYU9bDlqEv4kwQ1lF7ZgHaED.webp',
	pitch:
		"[Je conçois des applications web temps réel, robustes et maintenables avec Elixir, Phoenix et LiveView. J'aime les systèmes qui tiennent la charge et le code qui se lit facilement.]",
	links: {
		email: 'thomas.rudl@pm.me',
		github: 'https://github.com/Altior1',
		linkedin: 'www.linkedin.com/in/thomas-rudloft',
	},
};

export const skills: { group: string; items: string[] }[] = [
	{ group: 'Langages', items: ['Elixir', 'JavaScript'] },
	{ group: 'Écosystème', items: ['Phoenix', 'LiveView', 'Ecto'] },
	{ group: 'Données', items: ['PostgreSQL', 'SQL'] },
	{ group: 'Outils', items: ['Git', 'Docker', 'github actions'] },
];

export const experiences: {
	role: string;
	company: string;
	period: string;
	description: string;
	highlights: string[];
	stack: string[];
}[] = [
	{
		role: 'Développeur Elixir',
		company: 'Inter-Gestion',
		period: '2025 — Aujourd’hui',
		description: 'développeur/ data analyst',
		highlights: [
			'développement d\'un intranet',
			'mise en place d\'outils d\'analyse de données',
		],
		stack: ['Elixir', 'Phoenix', 'LiveView', 'PostgreSQL', 'Power BI'],
	},

];

export const projects: { name: string; description: string; url?: string; stack: string[] }[] = [
	{
		name: 'Ce CV',
		description: 'Site statique généré avec Astro.',
		stack: ['Astro'],
	},
];

export const education: { degree: string; school: string; period: string }[] = [
	{ degree: 'Formation CDA', school: 'M2I', period: '2025' },
	{ degree: 'IUT d\'informatique', school: 'Université de Orléans', period: '2018-2019' },
	{ degree: 'Licence de mathématiques', school: 'Université de Orléans', period: '2015-2018' },
	{ degree: 'prépa scientifique MPSI/MP', school: 'Lycée Pothier', period: '2013-2015' }
];
