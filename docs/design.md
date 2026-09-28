# Tomorrow: design direction

A dark editor that feels like light emerging from an unlit space.

## References

Reviewed live on 27 September 2026. These are visual references, not claims
about when each site launched.

| Reference | Relevant quality | Translation to Zed |
| --- | --- | --- |
| [oh-my-pi](https://omp.sh) | Black space, spectral particles, precise controls | Primary direction: ink-black canvas and orchid focus and cool spectral syntax |
| [Defined](https://definedvc.com) | Iridescent cyan, blue, and pink against black | Related spectral hues across syntax categories |
| [xmcp](https://xmcp.dev) | Monochrome particles and fine square controls | Neutral chrome, subtle borders, crisp text |
| [Pryzm](https://pryzm.design) | Grain, glass, and shifting material colors | Close surface values with colored selection layers |
| [Basement](https://basement.studio) | Architectural shadows and wireframe structure | Distinct panel depth and fine indentation guides |
| [Monolog](https://bymonolog.com) | Halftone atmosphere and restrained monochrome type | Quiet UI surrounding the syntax colors |

Also inspected Linear, Resend, Raycast, Roger Oddone, and Lusion. Their
current homepages were less aligned with the requested direction. Active
Theory did not render a usable reference in the research browser.

Negative reference: [SynthWave '84](https://vscodethemes.com/e/RobbOwen.synthwave-vscode/synthwave-84).
Avoid its purple environment, saturated yellow keywords, broadly pink variables,
and retro neon character. Keep variables silver, backgrounds neutral, and
spectral colors localized. No glow effects or decorative italics.

## Core palette

| Color | Hex | Role |
| --- | --- | --- |
| Void | `#09090B` | Editor and terminal |
| Carbon | `#0D0D10` | Recessed project panel |
| Silver | `#E5E5EC` | Primary text |
| Violet | `#B69AF6` | Keywords |
| Ice | `#76CADB` | Functions |
| Orchid | `#DF8DD1` | Focus and UI accents |

Silver-blue strings (`#BFC9DD`) keep dense code calm. Periwinkle literals
(`#91AFF0`), violet keywords, icy functions, and orchid types (`#DD9BCD`) form
a connected spectrum. Primitive types use a quieter blue (`#B4C6E7`) so dense
type annotations do not become a wall of pink. The cursor is orchid (`#E28FD1`).
Amber, green, and red carry status meaning.

Properties and JSON keys use a quieter structural violet (`#B9A3E8`). It is
distinct from silver-blue string values without adding a new hue family.

## Translation

Zed owns layout, typeface selection, corner geometry, and motion. The theme
works through color, opacity, and syntax emphasis. The spectral effect comes
from small, readable color accents, not a background illustration.

The editor is the dominant plane. Darker title, tab, and status bars recede;
the project panel is slightly lifted; menus occupy the lightest surface.
Selected tabs carry a faint violet tint. Focus remains visible through borders,
active line numbers, and the orchid cursor.

Use the user's existing fonts. The reference uses Geist and JetBrains Mono;
JetBrains Mono is an optional companion, not a theme dependency. Normal-weight,
upright code preserves structure. Markdown alone uses heading weight and emphasis.

## Critique before implementation

The initial warm graphite and sage direction was too conventional for the
brief after clarification. Replace it with neutral ink, silver text, and a
connected violet/blue/cyan/pink spectrum. Concentrate color in code and state;
keep the UI almost monochrome. Website texture and motion inform the atmosphere
but would interfere with an editor's primary job if reproduced literally.

## Native review refinements

The first implementation was too conventionally pastel in dense TypeScript.
Cool the strings and literals toward silver, bring functions toward ice cyan,
and reserve amber for warnings. Rust and Python keep enough separation between
types, functions, and keywords without painting ordinary variables.

JSON initially needed more separation between keys and string values, so its
keys received violet. The later property review extends that distinction across
languages. Predictive text was lifted slightly so that it remains readable through
the local selection tint. ANSI black remains charcoal because terminal tools
also use it as a background; bright black is the legible gray text variant.

## Second review against the references

The first finished pass had enough contrast but too little color character.
Comparing it directly with oh-my-pi and Defined exposed a mismatch: their color
is localized and decisive, while the theme's accents were uniformly softened.
The revision increases chroma in the existing violet, cyan, and orchid roles
while preserving neutral variables, silver-blue strings, and the black canvas.

| Criterion | Review and resulting decision |
| --- | --- |
| oh-my-pi's spectral identity | Sharpen the cyan/violet syntax and use orchid for focus, the cursor, and active search |
| xmcp's quiet structure | Keep panels, borders, and the editor neutral and closely spaced in brightness |
| Defined's related hues | Use a connected cyan-blue-violet-orchid range; reserve amber and green for status |
| Long-session legibility | Retain readable comments; reduce inlay hints to secondary gray; distinguish primitive and named types |
| Practical interaction | Define active search, diff rows and words, code lenses, and Vim mode states explicitly |
| SynthWave '84 rejection | No purple canvas, glow, yellow keywords, or uniformly pink variable text |

The current Zed source exposes fields absent from the published v0.2.0 schema,
including `search.active_match_background` and `editor.diff_hunk.*`. Their names
were checked against [Zed's theme content definitions](https://github.com/zed-industries/zed/blob/main/crates/settings_content/src/theme.rs),
then tested in the native editor. A clean screenshot alone was insufficient:
this review also used an intentional type error and a real Git diff in a
temporary fixture repository.

The final selection check exposed a contrast problem when translucent selections
overlapped diff colors. All eight collaboration selections now use opaque dark
fills, retaining their tint without compounding with the underlying surface.
Changed-word backgrounds are also opaque. The selected-diff capture records
the resulting native behavior.

Compare the [first pass](previews/before-python.jpg) with the
[revised Python view](previews/python.jpg). See the [validation record](validation.md)
for the language and interaction checks.

## Property and value review

The previous review missed a real weakness in TOML and JavaScript objects.
Property gray (`#C7C7D5`) and string silver-blue (`#BFC9DD`) both passed contrast
checks against the canvas but were too similar when adjacent. Passing contrast
does not establish that two syntax roles are easy to distinguish.

The revised property color is `#B9A3E8`, shared by JSON keys. This covers TOML
tables, dotted and quoted keys, inline tables, ordinary JavaScript object keys,
shorthand properties, member access, and other grammars' property captures.
Function calls remain cyan, named types orchid, and ordinary variables silver.

Compared again with the live references:

| Reference | Decision after comparison |
| --- | --- |
| [oh-my-pi](https://omp.sh) | Preserve localized spectral color and the neutral black canvas; stronger key recognition serves the code's structure |
| [oh-my-pi documentation](https://omp.sh/docs) | Colored navigation labels sit beside neutral reading text; translate that hierarchy into violet keys and silver-blue content |
| [Defined](https://definedvc.com) | Keep the related violet/cyan/orchid family, without spreading the hero's intense color across every token |
| [xmcp](https://xmcp.dev) | Preserve precise, almost monochrome surrounding controls as code gains clearer structure |

Compare [TOML before](previews/before-toml.jpg) and [after](previews/toml.jpg),
and [JavaScript before](previews/before-javascript.jpg) and
[after](previews/javascript.jpg). The review also revisited TypeScript, Rust,
Go, Python, JSON, CSS, HTML, and Markdown in native Zed.

One grammar limitation remains: Zed's JavaScript and TypeScript queries classify
quoted object keys as ordinary strings. A theme cannot distinguish two tokens
with the same capture. The JavaScript specimen deliberately retains a quoted
`"Content-Type"` key so this limitation stays visible. TOML's quoted keys have a
property capture and render correctly.

This review used only the references discussed in this conversation. No Syrca
chat, theme source, or design brief was used.
