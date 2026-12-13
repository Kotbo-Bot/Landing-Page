// À part de `jsonld.js` : `Seo.svelte` est sur toutes les pages, et importer
// `jsonld.js` leur enverrait le texte de tous les billets.
/**
 * Le `<script>` tel que les pages l'injectent, et tel que la CSP l'empreinte.
 * `<`, `>` et `&` sont échappés : le texte des articles vient de l'API, et un
 * `</script>` dans un titre fermerait la balise.
 */
export function jsonLdString(/** @type {object} */ data) {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}
