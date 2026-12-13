// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	/** Jour du build, posé par `vite.config.ts` (publication programmée du blog). */
	const __BUILD_DAY__: string | undefined;
	const __ARTICLE_SLUGS__: { releases: string[]; blog: Record<'fr' | 'en', string>[] };
	const __HERO_POST__: { slug: Record<'fr' | 'en', string>; teaser: Record<'fr' | 'en', string> };

	namespace App {
		interface Platform {
			env: Env;
			ctx: ExecutionContext;
			caches: CacheStorage;
			cf?: IncomingRequestCfProperties
		}

		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
	}
}

export {};
