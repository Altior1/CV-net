// Gère la face affichée du profil (« dev » ou « data »).
// L'état vit dans <html data-facet="…"> : le CSS s'occupe du reste (couleurs, carte retournée, sections).
import type { Facet } from '../data/cv';

const root = document.documentElement;

export const currentFacet = (): Facet => (root.dataset.facet === 'data' ? 'data' : 'dev');

// Met à jour tout ce que le CSS ne peut pas faire seul : accessibilité, adresse de la page.
const sync = (facet: Facet) => {
	document.querySelectorAll<HTMLElement>('[data-set-facet]').forEach((b) => {
		b.setAttribute('aria-pressed', String(b.dataset.setFacet === facet));
	});
	// La face cachée de la carte ne doit être ni lue ni atteinte au clavier
	document.querySelectorAll<HTMLElement>('[data-face]').forEach((face) => {
		const hidden = face.dataset.face !== facet;
		face.inert = hidden;
		face.setAttribute('aria-hidden', String(hidden));
	});
};

export const setFacet = (facet: Facet) => {
	if (facet === currentFacet()) return;
	root.dataset.facet = facet;
	sync(facet);

	// L'adresse suit la face (/ ou /data) : le lien copié ouvre la bonne face, avec le bon aperçu
	history.replaceState(null, '', (facet === 'data' ? '/data' : '/') + location.hash);
	const titles = document.querySelector<HTMLElement>('[data-title-dev]');
	const title = titles?.dataset[facet === 'data' ? 'titleData' : 'titleDev'];
	if (title) document.title = title;

	const avatar = document.getElementById('avatar');
	if (avatar) {
		avatar.classList.remove('spin');
		void avatar.offsetWidth; // relance l'animation même si elle vient de jouer
		avatar.classList.add('spin');
	}

	document.dispatchEvent(new CustomEvent<Facet>('facetchange', { detail: facet }));
};

export const initFacet = () => {
	sync(currentFacet());
	document.addEventListener('click', (e) => {
		const target = e.target instanceof Element ? e.target : null;
		const setter = target?.closest<HTMLElement>('[data-set-facet]');
		if (setter) return setFacet(setter.dataset.setFacet === 'data' ? 'data' : 'dev');
		if (target?.closest('[data-flip]')) setFacet(currentFacet() === 'dev' ? 'data' : 'dev');
	});
};
