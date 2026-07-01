import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
const PALETTES = {
    // Full-spectrum cycles.
    rainbow: { hueStart: 0, hueRange: 360, sat: 90, light: 60 },
    pastel: { hueStart: 0, hueRange: 360, sat: 55, light: 80 },
    // Reworked neon — max saturation + high lightness gives the glowy
    // "lit-sign" feel, distinct from rainbow (which sits at sat 90 /
    // light 60) and pastel (low sat / high light). At 100 sat / 72
    // light the hues all read as classic neon: hot pink, cyan, lime,
    // electric blue — no muddy mid-tones.
    neon: { hueStart: 0, hueRange: 360, sat: 100, light: 72 },
    candy: { hueStart: 280, hueRange: 130, sat: 95, light: 70 },
    // Tonal ranges — narrow hue window with consistent feel.
    sunset: { hueStart: 350, hueRange: 80, sat: 90, light: 60 },
    ocean: { hueStart: 170, hueRange: 80, sat: 80, light: 60 },
    forest: { hueStart: 90, hueRange: 60, sat: 65, light: 55 },
    mono: { hueStart: 220, hueRange: 30, sat: 35, light: 70 },
};
function ColorfulTypeMotionHero(props) {
    const { rootRef, reducedMotion, heading = 'colour in motion', palette = 'pastel', speed = 0.8, phaseStep = 30, fontSize = 150, headingFontFamily = 'Inter', headingFontWeight = '900', transparentBackground = false, bgColor = '#0a0c14', } = props;
    useHeroReady(props);
    const weight = W[String(headingFontWeight)] ?? '900';
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '700', '800', '900'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const letters = React.useMemo(() => Array.from(String(heading || '')), [heading]);
    // Group letters into word runs so the line only wraps at word
    // boundaries — previously each char was a sibling flex item and
    // `flex-wrap: wrap` could break mid-word.
    const words = React.useMemo(() => {
        const out = [];
        let cur = [];
        for (let i = 0; i < letters.length; i++) {
            const c = letters[i] ?? '';
            if (c === ' ') {
                if (cur.length) {
                    out.push(cur);
                    cur = [];
                }
            }
            else {
                cur.push({ i, ch: c });
            }
        }
        if (cur.length)
            out.push(cur);
        return out;
    }, [letters]);
    const refs = React.useRef([]);
    const t = React.useRef(0);
    const spec = React.useMemo(() => PALETTES[palette] ?? PALETTES.pastel, [palette]);
    useHeroAnimationFrame(rootRef, ({ delta }) => {
        if (reducedMotion)
            return;
        t.current += delta * speed;
        const range = Math.max(1, spec.hueRange);
        for (let i = 0; i < letters.length; i++) {
            const el = refs.current[i];
            if (!el)
                continue;
            // Animate around the palette's hue window so narrow-range
            // palettes (sunset, ocean...) stay tonally coherent.
            const raw = (t.current * range + i * phaseStep) % range;
            const hue = spec.hueStart + (raw < 0 ? raw + range : raw);
            el.style.color = `hsl(${hue}, ${spec.sat}%, ${spec.light}%)`;
        }
    });
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsx("div", { className: "crazygl-ctm-h", style: { fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(28, fontSize)}px` }, children: words.map((word, wi) => (_jsx("span", { className: "crazygl-ctm-w", children: word.map(({ i, ch }) => (_jsx("span", { ref: (el) => { refs.current[i] = el; }, className: "crazygl-ctm-c", children: ch }, i))) }, wi))) }) })] }));
}
export default function ColorfulTypeMotion(props) { return _jsx(CrazyGLWrapper, { hero: ColorfulTypeMotionHero, metadata: metadata, ...props }); }
export { metadata };
