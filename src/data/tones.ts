// Colours the content can choose from. Each has a `.tone-<name>` class in global.css that sets
// `--tone`, because the page's Content Security Policy doesn't allow inline style attributes.
export const TONES = [
  "red", "brick", "oxblood", "green", "apricot", "orange", "mustard", "pink", "blue", "olive", "yellow",
  "blush", "peach", "lilac", "butter", "sand", "rose", "apricot-light",
] as const;
export type Tone = (typeof TONES)[number];
