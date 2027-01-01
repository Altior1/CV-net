// Types pour wawoff2 (conversion des polices woff2 → TTF pour les images d'aperçu), qui n'en fournit pas
declare module 'wawoff2' {
	export function decompress(input: Uint8Array): Promise<Uint8Array>;
	export function compress(input: Uint8Array): Promise<Uint8Array>;
}
