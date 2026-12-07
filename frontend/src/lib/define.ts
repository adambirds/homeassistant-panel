/**
 * Register a custom element once. After an update, Home Assistant can load
 * the new bundle into a tab that still has the old one; defining a name
 * twice would throw and stop the panel from loading, so the tab keeps the
 * elements it has until the page is reloaded.
 */
export function define(name: string, element: CustomElementConstructor): void {
  if (!customElements.get(name)) customElements.define(name, element);
}
