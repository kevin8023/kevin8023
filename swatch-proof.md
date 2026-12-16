# A proof sheet for color labels

A pale pink hex code looks fine in the design file. In a small preview, the white label on top of it disappears. This little script chooses black or white text **for each swatch** and prints the contrast ratio below the code.

![Six swatches in pairs. The left and right columns compare two roses, two greens and two off-whites. All six use black lettering.](swatches.svg)

## Make your own

Save [swatch-proof.mjs](swatch-proof.mjs) in an empty folder. With Node.js installed, run one of these commands there. No packages, accounts or image uploads are needed.

```sh
node swatch-proof.mjs
```

Or supply your own colors, in reading order. The output is a new `swatches.svg` file. Move or rename it before making another sheet. The script refuses to overwrite an existing file.

```sh
node swatch-proof.mjs 4B5E78 EFE6D5 B9848C 4F3B2F
```

The default pairs use two palettes from my Color Season Check project. The left column samples [Soft Summer](https://colorseasoncheck.com/soft-summer-color-palette) and the right samples [Soft Autumn](https://colorseasoncheck.com/soft-autumn-color-palette). Cover the other rows and compare one pair at a time on the same screen. The contrast numbers describe label readability, not how a shade will look on a person.

## A three-size check before sharing an image

1. **At feed size** (about 320 px wide), can you still distinguish the labels? If the ratios look good but the small text blurs, increase its size or cut the number of rows.
2. **At actual size**, compare each printed code against the source list, one pair at a time. A transposed digit can give you an attractive but incorrect palette. Generating the text and fill from the same variable removes that second typing step.
3. **At 200%**, look for missing glyphs and fuzzy edges. Edit the SVG or regenerate it if you have the source. For an existing flattened poster with garbled words, my [image lettering repair tool](https://fixtextinimage.com/fix-ai-generated-image-text) is another option. Check the corrected spelling and sample the flat colors again after any image edit.

The calculation assumes opaque, solid sRGB fills. A photo, gradient, translucent overlay or patterned background needs a separate check where the text actually sits.
