/**
 * True when the studio is shown inside another page's frame. GitHub Pages cannot send a
 * frame-ancestors header, so the studio checks for itself and refuses to run framed: a page
 * that frames it could otherwise lay its own controls over the studio's (clickjacking).
 * Reading top and self is allowed across origins; if a browser throws instead, assume framed.
 */
export function isFramed(win: { readonly top: unknown; readonly self: unknown }): boolean {
  try {
    return win.top !== win.self;
  } catch {
    return true;
  }
}
