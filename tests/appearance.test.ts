import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Character, Courtyard } from "../src/components/illustration";
import {
  contentSchema,
  demoContent,
  publicationSchema,
  themes,
  ceremonyKinds,
} from "../src/lib/content";
import {
  characterOptions,
  outfitOptions,
  ceremonyPartners,
  fitOption,
  optionsFor,
} from "../src/lib/appearance";
import { CeremonyArt } from "../src/features/invitations/ceremony-art";

describe("Invitation appearance choices", () => {
  it.each(
    characterOptions.flatMap((look, index) =>
      "beard" in look && look.beard ? [index] : [],
    ),
  )(
    "keeps a visible beard on men's character %s in both rendering modes",
    (appearance) => {
      for (const composited of [false, true]) {
        const svg = renderToStaticMarkup(
          createElement(Character, { appearance, outfit: 1, composited }),
        );
        expect(svg).toContain('class="character-beard"');
        expect(svg).toContain('data-cut="tailored"');
      }
    },
  );

  it("offers sixteen looks and twelve outfits for each gender, never mixed", () => {
    for (const gender of ["female", "male"] as const) {
      const looks = optionsFor(characterOptions, gender);
      const outfits = optionsFor(outfitOptions, gender);
      expect(looks).toHaveLength(16);
      // Ten everyday outfits plus two bridal or groom outfits each.
      expect(outfits).toHaveLength(12);
      for (const index of looks)
        expect(characterOptions[index].gender).toBe(gender);
      for (const index of outfits)
        expect(outfitOptions[index].gender).toBe(gender);
    }
    // Women never wear sherwanis, men never wear lehengas or sarees.
    for (const index of optionsFor(outfitOptions, "male"))
      expect(outfitOptions[index].shape).toBe("straight");
    for (const index of optionsFor(outfitOptions, "female"))
      expect(outfitOptions[index].shape).not.toBe("straight");
  });

  it("swaps in a matching look and outfit when a partner's gender changes", () => {
    // Character 0 and outfit 0 are women's choices.
    expect(fitOption(characterOptions, 0, "female")).toBe(0);
    expect(
      characterOptions[fitOption(characterOptions, 0, "male")].gender,
    ).toBe("male");
    expect(outfitOptions[fitOption(outfitOptions, 0, "male")].gender).toBe(
      "male",
    );
  });

  it("saves and publishes every choice for both partners without changing its ID", () => {
    // IDs are persisted: older choices keep their index, new ones are appended.
    expect(characterOptions).toHaveLength(32);
    expect(outfitOptions).toHaveLength(24);
    const last = characterOptions.length - 1;
    for (const theme of themes) {
      for (let appearance = 0; appearance <= last; appearance++) {
        const content = {
          ...demoContent,
          theme,
          characters: [appearance, last - appearance],
          outfits: [
            (last - appearance) % outfitOptions.length,
            appearance % outfitOptions.length,
          ],
        };
        expect(publicationSchema.parse(content)).toMatchObject(content);
      }
    }
  });

  it.each([-1, 32, 1.5, NaN])(
    "rejects invalid saved choice %s for either partner",
    (invalid) => {
      for (const field of ["characters", "outfits"] as const) {
        for (const pair of [
          [invalid, 0],
          [0, invalid],
        ]) {
          expect(
            contentSchema.safeParse({ ...demoContent, [field]: pair }).success,
          ).toBe(false);
        }
      }
    },
  );

  it("renders every character/outfit combination with valid colors in every occasion", () => {
    for (const occasion of ["everyday", "sangeet", "baraat"] as const) {
      for (
        let appearance = 0;
        appearance < characterOptions.length;
        appearance++
      ) {
        for (let outfit = 0; outfit < outfitOptions.length; outfit++) {
          const svg = renderToStaticMarkup(
            createElement(Character, { appearance, outfit, occasion }),
          );
          const attire = outfitOptions[outfit];
          expect(svg).toContain(`fill="${characterOptions[appearance].skin}"`);
          // Sangeet swaps each outfit into its evening colour.
          expect(svg).toContain(
            `fill="${occasion === "sangeet" ? attire.sangeet : attire.color}"`,
          );
          expect(svg).not.toMatch(/undefined|NaN/);
        }
      }
    }
  });

  it.each(themes)("renders the %s world with the newest choices", (theme) => {
    const svg = renderToStaticMarkup(
      createElement(Courtyard, { theme, characters: [8, 9], outfits: [8, 9] }),
    );
    expect(svg).not.toMatch(/undefined|NaN/);
    expect(svg).toContain('role="img"');
  });

  it.each(ceremonyKinds)(
    "keeps both partners' selected clothes in %s",
    (kind) => {
      const svg = renderToStaticMarkup(
        createElement(CeremonyArt, {
          kind,
          content: { ...demoContent, characters: [8, 9], outfits: [6, 7] },
        }),
      );
      expect(svg).toContain('data-outfit="6" data-appearance="8"');
      expect(svg).toContain('data-outfit="7" data-appearance="9"');
      expect(svg).not.toMatch(/data-outfit="(?!6")\d+" data-appearance="8"/);
      expect(svg).not.toMatch(/data-outfit="(?!7")\d+" data-appearance="9"/);
      if (kind === "sangeet") expect(svg).not.toContain("foreignObject");
    },
  );

  it.each([
    { genders: ["female", "male"] as const, arriving: 1, waiting: 0 },
    { genders: ["male", "female"] as const, arriving: 0, waiting: 1 },
    { genders: ["female", "female"] as const, arriving: 1, waiting: 0 },
    { genders: ["male", "male"] as const, arriving: 1, waiting: 0 },
  ])(
    "saves gender choices and assigns ceremony roles for $genders",
    ({ genders, arriving, waiting }) => {
      const content = contentSchema.parse({
        ...demoContent,
        genders,
        outfits: [6, 7],
      });
      expect(content.genders).toEqual(genders);
      expect(publicationSchema.parse(content).genders).toEqual(genders);
      expect(ceremonyPartners(content.genders)).toEqual({ arriving, waiting });
      const svg = renderToStaticMarkup(
        createElement(CeremonyArt, { kind: "wedding", content }),
      );
      expect(svg).toContain(
        `data-wedding-role="arriving" data-partner="${arriving}"`,
      );
      expect(svg).toContain(
        `data-wedding-role="waiting" data-partner="${waiting}"`,
      );
      expect(svg).toContain(
        `data-attire="baraat" data-outfit="${content.outfits[arriving]}" data-appearance="${content.characters[arriving]}"`,
      );
    },
  );

  it("keeps older invitations valid and rejects invalid gender choices", () => {
    const legacy = { ...demoContent, genders: undefined };
    expect(contentSchema.safeParse(legacy).success).toBe(true);
    expect(ceremonyPartners(legacy.genders)).toEqual({
      arriving: 1,
      waiting: 0,
    });
    for (const genders of [
      ["invalid", "female"],
      ["male"],
      ["female", "male", "male"],
    ]) {
      expect(contentSchema.safeParse({ ...demoContent, genders }).success).toBe(
        false,
      );
    }
  });

  it("gives all six themes a distinct painted plate or building geometry", () => {
    const buildings = themes.map((theme) => {
      const svg = renderToStaticMarkup(
        createElement(Courtyard, { theme }, false),
      );
      const plate = svg.match(/data-plate="[^"]+"[^]*?href="([^"]+)"/);
      if (plate) return plate[1];
      expect(svg).toContain(`data-architecture="${theme}"`);
      // Ignore palette changes: the actual paths, windows and rooflines must differ.
      return [...svg.matchAll(/ d="([^"]+)"/g)]
        .map((match) => match[1])
        .join("|");
    });
    expect(new Set(buildings).size).toBe(themes.length);
  });
});
