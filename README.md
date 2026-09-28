# Tomorrow

An ink-black theme for Zed. Silver text, spectral color, and an orchid cursor.

![Tomorrow in Zed, editing Python](docs/previews/python.jpg)

Violet keywords and keys shape the code. Icy functions and orchid types give it color.
Strings stay silver-blue, comments stay readable, and the surrounding interface
recedes into black. Built for a full working day.

## Install

1. Download or clone this folder.
2. In Zed, open **Extensions**, choose **Install Dev Extension**, and select this
   folder, containing `extension.toml`.
3. Open the theme selector and choose **Tomorrow**.

After editing the theme, return to Extensions and click **Rebuild** beside
Tomorrow. The command palette also provides **zed: rebuild dev extension**.

The theme preserves your font, font size, and editor preferences. JetBrains Mono
is an optional companion if you want the reference sites' typography.

## Preview

These are screenshots from native Zed, cropped to the relevant editor area.

[TypeScript](docs/previews/typescript.jpg) · [Rust](docs/previews/rust.jpg) ·
[Python](docs/previews/python.jpg) · [JSON](docs/previews/json.jpg) ·
[CSS](docs/previews/css.jpg) · [Markdown](docs/previews/markdown.jpg) ·
[Terminal](docs/previews/terminal.jpg) · [Search](docs/previews/search.jpg) ·
[Selection](docs/previews/selection.jpg) · [Go](docs/previews/go.jpg) ·
[HTML](docs/previews/html.jpg) · [Diff](docs/previews/diff.jpg) ·
[Selected diff](docs/previews/selected-diff.jpg) · [Diagnostics](docs/previews/diagnostics.jpg)

[TOML](docs/previews/toml.jpg) · [JavaScript objects](docs/previews/javascript.jpg) ·
[Selected TOML](docs/previews/toml-selection.jpg)

Open the files in `examples/` to try the same content. Run
`sh examples/ansi.sh` in Zed's terminal to inspect the ANSI palette.

## Details

- 55 syntax captures, including JSON keys, Markdown, and diff syntax.
- Explicit active-search, diff, diagnostic, and Vim-mode colors alongside menus,
  panels, selections, and terminal colors.
- Normal, bright, and dim ANSI palettes; eight collaboration colors.
- Primary text contrast of **15.87:1**. All configured syntax colors reach at
  least **6.32:1** on the editor canvas and **4.74:1** through the local selection.

Inspired by [oh-my-pi](https://omp.sh), with additional studies of Defined,
xmcp, Pryzm, Basement, and Monolog. See the [design notes](docs/design.md) and
[validation record](docs/validation.md).

Zed currently highlights quoted JavaScript/TypeScript keys as strings. Their
color cannot be separated from string values by a theme alone. Bare object keys,
JSON keys, and both bare and quoted TOML keys use the dedicated key color.

MIT licensed.
