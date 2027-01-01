// Associe un nom de techno (tel qu'écrit dans cv.ts) à une icône.
// Une techno absente de cette liste s'affiche simplement sans icône.
const techIcons: Record<string, string> = {
	elixir: 'simple-icons:elixir',
	phoenix: 'simple-icons:phoenixframework',
	liveview: 'simple-icons:phoenixframework',
	javascript: 'simple-icons:javascript',
	postgresql: 'simple-icons:postgresql',
	sql: 'lucide:database',
	git: 'simple-icons:git',
	docker: 'simple-icons:docker',
	'github actions': 'simple-icons:githubactions',
	'power bi': 'simple-icons:powerbi',
	astro: 'simple-icons:astro',
};

export const iconFor = (tech: string): string | undefined => techIcons[tech.toLowerCase()];
