export type CharacterGender = "male" | "female";

// Invitations saved before gender selection keep their original partner roles.
export function ceremonyPartners(
  genders: [CharacterGender, CharacterGender] = ["female", "male"],
) {
  const arriving = genders[0] === "male" && genders[1] === "female" ? 0 : 1;
  const waiting = arriving === 0 ? 1 : 0;
  return { arriving, waiting } as const;
}

// IDs are persisted as array indices. Append new choices to preserve saved invitations.
// Every look and outfit belongs to one gender; the editor only offers matching ones.
// Skin tones span a warm Indian range from fair to medium brown, shared across genders.
export const characterOptions = [
  {
    name: "Side-swept waves",
    gender: "female",
    skin: "#d8a27b",
    hair: "#33272b",
    style: "waves",
  },
  {
    name: "Trimmed beard",
    gender: "male",
    skin: "#e2b18c",
    hair: "#33272b",
    style: "crop",
    beard: "short",
  },
  {
    name: "Long waves",
    gender: "female",
    skin: "#c28763",
    hair: "#33272b",
    style: "waves",
  },
  {
    name: "Full beard",
    gender: "male",
    skin: "#eabf9c",
    hair: "#33272b",
    style: "crop",
    beard: "full",
  },
  {
    name: "Elegant bun",
    gender: "female",
    skin: "#cd946d",
    hair: "#292329",
    style: "bun",
  },
  {
    name: "Curls & beard",
    gender: "male",
    skin: "#c28763",
    hair: "#252126",
    style: "curls",
    beard: "rounded",
  },
  {
    name: "Long braid",
    gender: "female",
    skin: "#e2b18c",
    hair: "#493129",
    style: "braid",
  },
  {
    name: "Quiff & beard",
    gender: "male",
    skin: "#cd946d",
    hair: "#30262a",
    style: "quiff",
    beard: "tapered",
  },
  {
    name: "Chin-length bob",
    gender: "female",
    skin: "#f1cdb0",
    hair: "#54392f",
    style: "bob",
  },
  {
    name: "Bearded classic",
    gender: "male",
    skin: "#b67b58",
    hair: "#292329",
    style: "beard",
    beard: "classic",
  },
  {
    name: "Soft curls",
    gender: "female",
    skin: "#b67b58",
    hair: "#2a1f22",
    style: "curly",
  },
  {
    name: "Low chignon & tikka",
    gender: "female",
    skin: "#d8a27b",
    hair: "#2d2226",
    style: "chignon",
  },
  {
    name: "High ponytail",
    gender: "female",
    skin: "#cd946d",
    hair: "#3b2a26",
    style: "ponytail",
  },
  {
    name: "Pixie cut",
    gender: "female",
    skin: "#eabf9c",
    hair: "#3a2a24",
    style: "pixie",
  },
  {
    name: "Half-up waves",
    gender: "female",
    skin: "#c28763",
    hair: "#231b1e",
    style: "halfup",
  },
  {
    name: "Side part",
    gender: "male",
    skin: "#d8a27b",
    hair: "#2b2125",
    style: "part",
  },
  {
    name: "Classic moustache",
    gender: "male",
    skin: "#cd946d",
    hair: "#272024",
    style: "crop",
    beard: "moustache",
  },
  {
    name: "Man bun & stubble",
    gender: "male",
    skin: "#c28763",
    hair: "#241d20",
    style: "manbun",
    beard: "short",
  },
  {
    name: "Soft waves",
    gender: "male",
    skin: "#f1cdb0",
    hair: "#4a352c",
    style: "wavy",
  },
  {
    name: "Silver & distinguished",
    gender: "male",
    skin: "#d8a27b",
    hair: "#6c6467",
    style: "part",
    beard: "full",
  },
] as const;

export const outfitOptions = [
  {
    name: "Draped silk",
    gender: "female",
    color: "#96364d",
    sangeet: "#824796",
    trim: "#d9b183",
    shape: "flared",
    detail: "drape",
  },
  {
    name: "Classic cream",
    gender: "male",
    color: "#f3deb5",
    sangeet: "#253c79",
    trim: "#b99c67",
    shape: "straight",
    detail: "buttons",
  },
  {
    name: "Garden formal",
    gender: "male",
    color: "#496554",
    sangeet: "#176e76",
    trim: "#bcaa79",
    shape: "straight",
    detail: "panels",
  },
  {
    name: "Rose lehenga",
    gender: "female",
    color: "#c77487",
    sangeet: "#ae497e",
    trim: "#f4d7b4",
    shape: "flared",
    detail: "floral",
  },
  {
    name: "Midnight sherwani",
    gender: "male",
    color: "#293b65",
    sangeet: "#354b91",
    trim: "#d6b574",
    shape: "straight",
    detail: "sash",
  },
  {
    name: "Saffron anarkali",
    gender: "female",
    color: "#dc9637",
    sangeet: "#bb692b",
    trim: "#fff0bd",
    shape: "flared",
    detail: "pleats",
  },
  {
    name: "Teal achkan",
    gender: "male",
    color: "#286e75",
    sangeet: "#195b69",
    trim: "#dfc18a",
    shape: "straight",
    detail: "buttons",
  },
  {
    name: "Lavender silk",
    gender: "female",
    color: "#9376ad",
    sangeet: "#654e96",
    trim: "#e9d9f0",
    shape: "flared",
    detail: "drape",
  },
  {
    name: "Ruby bandhgala",
    gender: "male",
    color: "#823549",
    sangeet: "#9c3863",
    trim: "#e1b986",
    shape: "straight",
    detail: "waistcoat",
  },
  {
    name: "Champagne festive",
    gender: "female",
    color: "#d7bb83",
    sangeet: "#a28351",
    trim: "#fff2cc",
    shape: "flared",
    detail: "tiers",
  },
  {
    name: "Banarasi saree",
    gender: "female",
    color: "#a3203f",
    sangeet: "#7a2a8c",
    trim: "#e6bf6a",
    shape: "saree",
    detail: "pallu",
  },
  {
    name: "Ivory chikankari",
    gender: "female",
    color: "#f4ecdc",
    sangeet: "#c9a7d8",
    trim: "#c8a46a",
    shape: "flared",
    detail: "floral",
  },
  {
    name: "Emerald lehenga",
    gender: "female",
    color: "#1f6650",
    sangeet: "#16586b",
    trim: "#e3c47e",
    shape: "flared",
    detail: "tiers",
  },
  {
    name: "Blush pastel",
    gender: "female",
    color: "#e8b4b2",
    sangeet: "#d98aa6",
    trim: "#fff1df",
    shape: "flared",
    detail: "drape",
  },
  {
    name: "Gold tissue saree",
    gender: "female",
    color: "#d9b36a",
    sangeet: "#b0803c",
    trim: "#8e2f47",
    shape: "saree",
    detail: "pallu",
  },
  {
    name: "Ivory jodhpuri",
    gender: "male",
    color: "#efe6d3",
    sangeet: "#3c4f7d",
    trim: "#c4a463",
    shape: "straight",
    detail: "brocade",
  },
  {
    name: "Black bandhgala",
    gender: "male",
    color: "#24212a",
    sangeet: "#1e2a4a",
    trim: "#c9a25a",
    shape: "straight",
    detail: "buttons",
  },
  {
    name: "Royal blue achkan",
    gender: "male",
    color: "#24427d",
    sangeet: "#2d3f8f",
    trim: "#e2c27a",
    shape: "straight",
    detail: "brocade",
  },
  {
    name: "Mint kurta & jacket",
    gender: "male",
    color: "#cfe3d2",
    sangeet: "#3e7f78",
    trim: "#b98f55",
    shape: "straight",
    detail: "waistcoat",
  },
  {
    name: "Gold brocade sherwani",
    gender: "male",
    color: "#c9a160",
    sangeet: "#8a5d2a",
    trim: "#7b2a3e",
    shape: "straight",
    detail: "sash",
  },
] as const;

type Option = { gender: CharacterGender };

/** Indices of the options that belong to a gender, in display order. */
export function optionsFor<T extends Option>(
  options: readonly T[],
  gender: CharacterGender,
) {
  return options.flatMap((option, index) =>
    option.gender === gender ? [index] : [],
  );
}

/** Keep a choice when it suits the gender; otherwise use that gender's first option. */
export function fitOption<T extends Option>(
  options: readonly T[],
  index: number,
  gender: CharacterGender,
) {
  return options[index]?.gender === gender
    ? index
    : optionsFor(options, gender)[0];
}

export const themeDescriptions = {
  royal: "A little grandeur. A lot of heart.",
  marigold: "Sunlit, spirited, full of warmth.",
  garden: "For a love that grows beautifully.",
  rose: "Soft petals and a little romance.",
  midnight: "A celebration beneath the stars.",
  lotus: "Serene waters, timeless beginnings.",
};

export const themeAccents = {
  royal: "#4a1728",
  marigold: "#793d2b",
  garden: "#315448",
  rose: "#843f59",
  midnight: "#283858",
  lotus: "#245d67",
};
