# unity-version-control-mcp: notes for agents

## Brand and themes

The look of this product comes from ProAnima Brand: https://github.com/ProAnima/proanima-brand (local checkout `../proanima-brand`; the repository is private). It is the single source of colours, palettes and themes, fonts, motion, icons, product names and copy rules. Read its `AGENTS.md` and `design-system/project/README.md` before changing the interface.

- Product in the brand: `uvcs-mcp` (UVCS MCP), line SDK, accent `#43D9FF`.
- In the code on 6 December 2026: no interface; the brand covers the name, the icon and the copyright line.
- Rule: a colour, palette, font, duration or icon changes in the brand first; this repository then takes the generated files from `dist/`. Do not add a palette or a theme here.

## Product standard

What works the same way in every product of the studio, whatever its design, is set by the `standard` group of ProAnima Brand: https://github.com/ProAnima/proanima-brand. The checklist of this product is `../proanima-brand/dist/standard/uvcs-mcp.md` (the rules by area and the state of the code, in Russian); it is generated from the brand tokens.

- Product: `uvcs-mcp` (UVCS MCP). Kind: SDK or developer tool. Model: open source. Id in ProAnima Hub: `uvcs-mcp`.
- Applies here: localization (optional), feedback (required), updates (recommended), about and legal (required). Does not apply: statistics and consent, cross-promotion, paywall and licence, settings and first run.
- State of the code on 6 December 2026: localization — follows the standard; feedback — follows the standard; updates — follows the standard; about and legal — partly. The checklist says what exactly is in the code.
- Shared names (setting keys, statistics events, licence states, Hub routes) are in `dist/json/standard.json` of the brand and in the constants of the platform files; shared strings in Russian and English are in `dist/l10n/proanima-common.*.json`.
- Rule: a shared setting, a statistics event or a shared string is added to the brand first. Statistics goes only to ProAnima Hub and only after consent; feedback goes through the Hub. When this code changes in one of the areas, update the product's row in `standard.products` of the brand.
