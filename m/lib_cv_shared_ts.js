// Teil des Lebenslaufs, den auch Client-Komponenten brauchen (keine Dateizugriffe). Daten: src/lib/cv.ts.
import logoFit from "./data_logos_json.js";
/** Größe des Logos im Feld (Breite/Höhe in Prozent), damit alle Logos gleich schwer wirken. Siehe docs/style-guide.md. */
export function logoBox(file) {
    if (!file)
        return undefined;
    const f = logoFit[file];
    return f ? `${f[0]}% ${f[1]}%` : undefined;
}
export const MEDIA = "./media";
