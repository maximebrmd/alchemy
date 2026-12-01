const shellQuote = (word: string) =>
  /^[A-Za-z0-9_\-./=:@%+,]+$/.test(word) ? word : `'${word.replace(/'/g, `'\\''`)}'`;

/** An exec-form argv as one shell command, for E2B's string steps. */
export const shellCommand = (argv: ReadonlyArray<string>) => argv.map(shellQuote).join(" ");
