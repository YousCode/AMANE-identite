/**
 * Une suite d'images jouée au défilement (la porte du prologue, les passages).
 *
 * Les images restent compressées en mémoire ; seules celles qui entourent l'image vue sont décodées,
 * hors du fil principal (createImageBitmap), et gardées décodées. Une image tirée sur la toile est donc
 * toujours prête : rien à décoder pendant le défilement, aucune saccade. Les autres sont rendues
 * au fur et à mesure, pour qu'un téléphone tienne la page entière.
 */
type Frame = ImageBitmap | HTMLImageElement;

/** Mémoire décodée qu'une suite s'accorde autour de l'image vue (environ 96 Mo). */
const BUDGET = 96 * 1024 * 1024;

const canBitmap = typeof createImageBitmap === 'function';

function decode(blob: Blob): Promise<Frame> {
  if (canBitmap) return createImageBitmap(blob);
  // Repli (navigateurs anciens) : une image décodée d'avance par le navigateur.
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.src = url;
  return img
    .decode()
    .then(() => img)
    .finally(() => URL.revokeObjectURL(url));
}

const release = (f: Frame | undefined) => {
  if (f && 'close' in f) f.close();
};

export class Sequence {
  private blobs: (Blob | undefined)[];
  private frames: (Frame | undefined)[];
  private pending = new Set<number>();
  private center = 0;
  private radius = 6;
  private turn = 0;
  /** Appelée quand une image décodée vient d'arriver : la toile peut être redessinée. */
  onReady: () => void = () => {};

  constructor(readonly length: number) {
    this.blobs = new Array(length);
    this.frames = new Array(length);
  }

  set(k: number, blob: Blob) {
    this.blobs[k] = blob;
    if (Math.abs(k - this.center) <= this.radius) this.load(k);
  }

  /** L'image vue est maintenant `k` (fractionnaire) : décode autour d'elle, rend le reste. */
  focus(k: number) {
    const c = Math.round(Math.min(this.length - 1, Math.max(0, k)));
    if (c === this.center && this.pending.size === 0 && this.frames[c]) return;
    this.center = c;
    for (let i = 0; i < this.length; i++) {
      if (Math.abs(i - c) <= this.radius) this.load(i);
      else if (this.frames[i]) {
        release(this.frames[i]);
        this.frames[i] = undefined;
      }
    }
  }

  /** Les deux images décodées qui encadrent `f` et le fondu de l'une à l'autre ; null si rien n'est prêt. */
  around(f: number): { a: number; b: number; A: Frame; B?: Frame; t: number } | null {
    let a = Math.floor(f);
    while (a > 0 && !this.frames[a]) a--;
    let b = Math.ceil(f);
    while (b < this.length - 1 && !this.frames[b]) b++;
    const A = this.frames[a] ?? this.frames[b];
    if (!A) return null;
    if (!this.frames[a]) return { a: b, b, A, t: 0 };
    const B = this.frames[b];
    // Fondu entre deux images voisines seulement. Plus éloignées (décodage en retard), leur mélange
    // ferait un fantôme : on montre la plus proche.
    if (B && b - a > 2) return f - a <= b - f ? { a, b: a, A, t: 0 } : { a: b, b, A: B, t: 0 };
    return { a, b, A, B, t: B && b > a ? Math.min(1, Math.max(0, (f - a) / (b - a))) : 0 };
  }

  /** Tout rendre : la suite est loin de l'écran. */
  clear() {
    this.turn++;
    this.frames.forEach(release);
    this.frames = new Array(this.length);
    this.blobs = new Array(this.length);
    this.pending.clear();
  }

  private load(k: number) {
    const blob = this.blobs[k];
    if (!blob || this.frames[k] || this.pending.has(k)) return;
    this.pending.add(k);
    const turn = this.turn;
    decode(blob)
      .then((frame) => {
        this.pending.delete(k);
        if (turn !== this.turn || Math.abs(k - this.center) > this.radius + 2) return release(frame);
        // La taille réelle d'une image fixe combien on peut en garder décodées.
        const bytes = frame.width * frame.height * 4;
        this.radius = Math.max(4, Math.min(this.length, Math.floor(BUDGET / bytes / 2)));
        this.frames[k] = frame;
        this.onReady();
      })
      .catch(() => this.pending.delete(k));
  }
}

/** Dessine `frame` en plein cadre sur la toile (comme object-fit: cover), avec l'opacité `alpha`. */
export function cover(ctx: CanvasRenderingContext2D, frame: Frame, w: number, h: number, alpha: number) {
  const s = Math.max(w / frame.width, h / frame.height);
  ctx.globalAlpha = alpha;
  ctx.drawImage(frame, (w - frame.width * s) / 2, (h - frame.height * s) / 2, frame.width * s, frame.height * s);
}
