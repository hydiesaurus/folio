/* Small helpers shared by the scripts */
export const $ = <T extends Element = HTMLElement>(
  s: string,
  el: ParentNode = document,
) => el.querySelector<T>(s)!;
export const $$ = <T extends Element = HTMLElement>(
  s: string,
  el: ParentNode = document,
) => [...el.querySelectorAll<T>(s)];
// True when the visitor asked for less motion
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
