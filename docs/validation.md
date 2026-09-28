# Validation

Reviewed in native Zed Preview 1.22.0 on macOS, 27 September 2026.

## Visual review

The development extension was loaded and selected in Zed. Rebuilds were verified
in Zed's extension log. The final palette was checked after the rebuild.

| Surface | What was inspected |
| --- | --- |
| TypeScript | Interfaces, types, functions, template interpolation, inlay hints |
| JavaScript | Nested objects, bare and quoted keys, shorthand, member access, strings, interpolation |
| TOML | Bare, dotted, and quoted keys, tables, arrays of tables, inline tables, strings, dates, numbers |
| Rust | Lifetimes, attributes, enums, structs, functions, macros |
| Python | Decorators, types, comprehensions, formatted strings |
| Go | Structs, interfaces, methods, control flow, strings, literals |
| HTML | Tags, attributes, nested markup, entities, text content |
| JSON | Separate key and string colors, booleans, numbers, null |
| CSS | Selectors, properties, values, custom properties, media queries |
| Markdown | Headings, emphasis, links, lists, fenced code, tables |
| Search | Distinct active and inactive matches, code legibility |
| Selection | Multiline selection, comments, cursor, matching brackets, selection over added code |
| Git diff | Real added/deleted rows and word highlights in a temporary repository |
| Diagnostics | Intentional TypeScript error, underline, message, and status indicator |
| Terminal | Normal, bright, dim, status colors, white on ANSI black |
| UI | Project panel, active tabs, command palette, theme selector, Extensions, Vim mode badges |

Screenshots in `previews/` are native captures with no color changes or simulated
editor chrome. They are cropped to remove unused space. Fonts, Vim mode, inlay
hints, and icon themes belong to the reviewer's Zed configuration.

All ten language views were inspected again after the property-color change.
The new TOML selection capture checks the revised key and string colors together.
The diff, diagnostics, and terminal captures record the preceding surface review;
their background and status palettes are unchanged. Contrast measurements were
recalculated with the new property foreground across all measured surfaces.

### Key and value separation

The original property gray was too close to the string color despite both being
readable on black. Properties and JSON keys now share `#B9A3E8`; strings retain
`#BFC9DD`. Property text has 8.97:1 contrast against the editor canvas.

The installed TOML query captures both bare and quoted keys as `property`.
[Zed's JavaScript query](https://github.com/zed-industries/zed/blob/main/crates/grammars/src/javascript/highlights.scm)
and [TypeScript query](https://github.com/zed-industries/zed/blob/main/crates/grammars/src/typescript/highlights.scm)
capture bare object keys as properties but quoted keys as strings. Native review
confirmed that remaining quoted-key limitation. The theme does not modify the
editor's language grammars or the user's syntax settings.

## Configuration and contrast

The theme passed Zed's official v0.2.0 JSON schema. The extension manifest parsed
as TOML, and its identifier and theme name were checked. There are 185 style
entries and 55 syntax captures.

Newer fields absent from the published schema were checked against
[Zed's current theme definitions](https://github.com/zed-industries/zed/blob/main/crates/settings_content/src/theme.rs)
and inspected in the native editor. This includes active search and diff colors.

Contrast uses sRGB relative luminance. Every configured syntax foreground was
measured against each surface below. Selection and changed-word backgrounds
are opaque, preventing stacked tints from reducing contrast in a diff.

| Pair | Contrast |
| --- | ---: |
| Primary editor text / editor canvas | 15.87:1 |
| Dimmest configured syntax / editor canvas | 6.32:1 |
| Dimmest configured syntax / local selection | 4.74:1 |
| Dimmest configured syntax / all eight collaboration selections | 4.56:1 minimum |
| Dimmest configured syntax / inactive search match | 4.92:1 |
| Dimmest configured syntax / active search match | 4.76:1 |
| Dimmest configured syntax / added diff row | 5.14:1 |
| Dimmest configured syntax / deleted diff row | 5.32:1 |
| Dimmest configured syntax / added word | 4.59:1 |
| Dimmest configured syntax / deleted word | 4.68:1 |
| ANSI white / ANSI black background | 6.03:1 |
| Normal ANSI colors / terminal canvas, excluding black | 8.49:1 minimum |
| Bright ANSI colors / terminal canvas, excluding black | 10.93:1 minimum |
| Dim ANSI colors / terminal canvas, excluding black | 5.74:1 minimum |

ANSI black and dim black are deliberately dark background roles. Bright black
provides readable gray text. Decorative guides and disabled controls are lower
contrast than readable content.

These checks establish color contrast and native rendering, not a guarantee
about every language grammar, terminal program, monitor, or long-term preference.
The Rust file is a standalone syntax specimen, not a Cargo workspace.
