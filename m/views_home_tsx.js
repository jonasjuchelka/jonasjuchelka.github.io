import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Link from "./link.js";
import { Schriftzug } from "./components_Schriftzug_tsx.js";
import { MapSection } from "./components_cv_MapSection_tsx.js";
import { HomeProjects } from "./components_cv_HomeProjects_tsx.js";
import { getPosts, formatDate } from "./lib_content_ts.js";
import { getCv, mapPlaces } from "./lib_cv_ts.js";
import { SITE_NAME, abs } from "./lib_site_ts.js";
import { LANGUAGES, availableLocales, getDict, localePath } from "./lib_i18n_ts.js";
import world from "./data_world_json.js";
export function homeMeta(lang) {
    const t = getDict(lang);
    const languages = Object.fromEntries(availableLocales().map((c) => [c, abs(localePath(c, "/"))]));
    languages["x-default"] = abs("/");
    return {
        title: { absolute: SITE_NAME },
        description: t.meta.description,
        alternates: { canonical: abs(localePath(lang, "/")), languages },
        openGraph: { title: SITE_NAME, description: t.meta.description, url: abs(localePath(lang, "/")), siteName: SITE_NAME, locale: LANGUAGES[lang]?.og ?? "de_DE", type: "website" },
    };
}
// Startseite: nur Foto und Schriftzug, darunter (nach der Leiste) die Aussage und zwei Buttons, dann die aktuellen
// Projekte (kompakt), die letzten Stationen, Globus und Blog. Ganz unten führt „Als Nächstes“ weiter zu den Projekten.
// Die Leiste sitzt hier unter dem Bild: das Bild liegt absolut oben, die Leiste bekommt per CSS (body:has(.home-hero)) Abstand.
export function HomeView({ lang }) {
    const d = getDict(lang);
    const t = d.home;
    const cv = getCv(lang);
    const posts = getPosts(lang).slice(0, 3);
    return (_jsxs(_Fragment, { children: [_jsxs("section", { className: "home-hero", "data-hero": true, "aria-label": SITE_NAME, children: [_jsxs("picture", { className: "home-hero__bg", children: [_jsx("source", { media: "(max-width: 600px) and (max-aspect-ratio: 4/5)", srcSet: "./media/fotos/jonas-phone.jpg" }), _jsx("img", { src: "./media/fotos/jonas-breit.jpg", alt: t.photoAlt, fetchPriority: "high" })] }), _jsx("div", { className: "home-hero__shade", "aria-hidden": "true" }), _jsx("div", { className: "wrap home-hero__in", children: _jsx(Schriftzug, { className: "home-hero__sz" }) })] }), _jsxs("section", { className: "wrap home-say", "aria-labelledby": "say-h", children: [_jsxs("h1", { id: "say-h", lang: "en", children: [_jsx("span", { children: t.headline1 }), " ", _jsxs("span", { children: [t.headline2, " ", _jsx("span", { className: "mark", children: t.headline2Mark }), t.headline2End] })] }), _jsxs("p", { className: "actions", children: [_jsx(Link, { href: localePath(lang, "/projects/"), className: "btn btn--primary", "data-testid": "link-hero-cv", children: t.ctaCv }), _jsx(Link, { href: localePath(lang, "/kontakt/"), className: "btn", "data-testid": "link-hero-contact", children: t.ctaContact })] })] }), _jsx(HomeProjects, { entries: cv.entries, places: mapPlaces(cv), t: d.projects, lang: lang, labels: { eyebrow: t.projectsEyebrow, title: d.nav.projects, path: t.projectsPath, all: t.allProjects } }), _jsx(MapSection, { entries: cv.entries, places: mapPlaces(cv), t: d.projects, lang: lang, world: world, title: t.mapTitle, aria: t.mapAria }), posts.length ? (_jsxs("section", { className: "wrap cv-sec", "aria-labelledby": "blog-h", children: [_jsx("h2", { id: "blog-h", className: "cv-h2", children: t.blogTitle }), _jsx("ul", { className: "home-posts", children: posts.map((p) => (_jsx("li", { children: _jsxs(Link, { href: localePath(lang, `/blog/${p.slug}/`), className: "home-post", children: [_jsx("span", { className: "cv-label", children: _jsx("time", { dateTime: p.date.toISOString(), children: formatDate(p.date, lang) }) }), _jsx("span", { className: "home-post__t", children: p.title }), _jsx("span", { className: "home-post__s", children: p.summary })] }) }, p.slug))) }), _jsx("p", { className: "more", children: _jsxs(Link, { href: localePath(lang, "/blog/"), children: [t.allPosts, " \u2192"] }) })] })) : null] }));
}
