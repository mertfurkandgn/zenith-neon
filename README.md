# Zenith Neon

A neon dark theme with comments you can actually read.

![Zenith Neon in the editor](https://raw.githubusercontent.com/mertfurkandgn/zenith-neon/main/images/screenshot.png)

- **Readable everywhere.** All 15 syntax colours reach 7:1 contrast (WCAG AAA) against the editor background, comments included.
- **One colour per role.** Functions, types, strings, parameters and 11 more each have their own.
- **Checked for colour blindness** in three simulations, with bold and italic backing up key roles.

**Install:** press `Ctrl+P`, paste `ext install mertfurkandgn.zenith-neon` and press Enter.

## Why Zenith Neon

**15 roles, 15 colours.** Keywords, declarations, functions, types, strings, numbers, constants, variables, properties, parameters, operators, punctuation, tags, regular expressions and comments each get their own hue. You can tell what a word *is* before you read it.

**AAA contrast on every syntax colour, comments included.** Each one reaches at least 7:1 against the editor background, the WCAG 2.2 AAA level for body text. For comparison, I measured 17 of the most-installed dark themes (all those also published on Open VSX): none reach 7:1 on comments, and 13 fall below even 4.5:1. The [measurements](research/contrast.csv) and the [script that produces them](research/contrast.js) are in this repository.

![Comment contrast in 17 popular dark themes compared with Zenith Neon](https://raw.githubusercontent.com/mertfurkandgn/zenith-neon/main/images/comment-contrast.png)

**Checked for colour blindness.** I simulated protanopia, deuteranopia and tritanopia (Machado et al., 2009). Some hues get close, such as declarations and functions under red-green colour blindness, so style carries meaning too: comments and parameters are italic, and function and type definitions are bold.

![The same code with normal vision and under a deuteranopia simulation](https://raw.githubusercontent.com/mertfurkandgn/zenith-neon/main/images/colour-blind.png)

*Left: normal vision. Right: the same code as seen with deuteranopia, the most common form of red-green colour blindness.*

**Already familiar.** The colour roles follow the conventions most popular dark themes share: violet and pink keywords, blue functions, green strings, yellow types, orange numbers and neutral variables. Your habits carry over on day one.

**A quiet workspace.** The interface stays dark, file names and menus stay light enough to read, and neon appears where it carries meaning: the cursor, the active line number, errors and your code.

## Palette

| Role | Colour | Contrast | Style |
| --- | --- | --- | --- |
| Variables | `#E2E3F6` | 15.3 : 1 | |
| Regular expressions | `#D1EC32` | 14.5 : 1 | |
| Strings | `#2BFDA0` | 14.4 : 1 | |
| Types and classes | `#FDD692` | 14.0 : 1 | bold at definition |
| Operators | `#71E1FD` | 12.8 : 1 | |
| Properties | `#31DBB3` | 11.0 : 1 | |
| Parameters | `#FEAD94` | 10.7 : 1 | italic |
| Declarations (`const`, `function`, `type`) | `#D7A6FB` | 9.9 : 1 | |
| Numbers | `#FCA737` | 9.9 : 1 | |
| Functions | `#5FC2FF` | 9.8 : 1 | bold at definition |
| Constants (`true`, `null`) | `#FE8B8F` | 8.6 : 1 | |
| Control flow (`if`, `return`, `await`) | `#FC68DA` | 7.5 : 1 | |
| Punctuation | `#919DBF` | 7.2 : 1 | |
| JSX and HTML tags | `#FC6D99` | 7.2 : 1 | |
| Comments | `#A193D7` | 7.1 : 1 | italic |

Background `#0B0D18`. Contrast follows the WCAG 2.2 formula.

## Install

Search for **Zenith Neon** in the Extensions view (`Ctrl+Shift+X`), or open it on the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=mertfurkandgn.zenith-neon) or [Open VSX](https://open-vsx.org/extension/mertfurkandgn/zenith-neon). Then run **Preferences: Color Theme** (`Ctrl+K Ctrl+T`) and choose **Zenith Neon**.

To install from a file instead:

1. Download the `.vsix` file from the [latest release](https://github.com/mertfurkandgn/zenith-neon/releases/latest).
2. In the Extensions view (`Ctrl+Shift+X`), open the `...` menu, choose **Install from VSIX...** and pick the file. From a terminal, `code --install-extension zenith-neon-<version>.vsix` does the same (`cursor` or `codium` instead of `code` for those editors).
3. Run **Preferences: Color Theme** (`Ctrl+K Ctrl+T`) and choose **Zenith Neon**.

Works in VS Code, Cursor, VSCodium and other editors compatible with VS Code.

## Recommended settings

```jsonc
{
  "editor.fontFamily": "'JetBrains Mono', Consolas, monospace",
  "editor.fontSize": 14.4,
  "editor.lineHeight": 1.4,
  "editor.letterSpacing": 0,
  "editor.disableMonospaceOptimizations": true,
  "editor.cursorSmoothCaretAnimation": "off",
  "editor.semanticHighlighting.enabled": true,
  "editor.bracketPairColorization.enabled": true,
  "editor.guides.bracketPairs": "active",
  "editor.stickyScroll.enabled": true,
  "window.zoomLevel": 0
}
```

The screenshots use exactly these settings with [JetBrains Mono](https://www.jetbrains.com/lp/mono/).

On Windows at 125 % display scaling, Monaco can cache a wrong character width. The caret and selection then drift to the right of the glyphs, and opening or closing the explorer often makes the drift appear or disappear. Three settings prevent that: `letterSpacing` must stay at `0` (fractional spacing accumulates), `fontSize` should be a multiple of `0.8` so device pixels stay whole (`14.4 × 1.25 = 18`), and `editor.disableMonospaceOptimizations` must be `true` so the editor measures real glyph widths instead of assuming a fixed cell. Sticky scroll pins the enclosing function or block to the top of the editor.

## Research

The design choices follow published studies, including where they disagree. The findings and references are in [research/README.md](research/README.md).

## License

[MIT](LICENSE) © mertfurkandgn
