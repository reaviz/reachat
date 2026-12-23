import { describe, it, expect } from 'vitest';
import { commonRedactMatchers, nanoMatcher } from './redactMatchers';

const matches = (text: string): string[] =>
  text.match(nanoMatcher.pattern) ?? [];

describe('nanoMatcher', () => {
  it('matches a Nano address in text', () => {
    const address =
      'nano_3t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohr3';
    expect(matches(`Send it to ${address} please.`)).toEqual([address]);
  });

  it('matches the legacy xrb_ prefix', () => {
    const address =
      'xrb_1111111111111111111111111111111111111111111111111111hifc8npp';
    expect(matches(address)).toEqual([address]);
  });

  it('ignores strings that are not Nano addresses', () => {
    // wrong length, letters outside the alphabet (0, 2, l, v), wrong first char
    expect(
      matches(
        'nano_3t6k35gi95 nano_0t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohr3 ' +
          'nano_3t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohrv ' +
          'nano_5t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohr3 nano editor'
      )
    ).toEqual([]);
  });

  it('is part of the common matchers', () => {
    expect(commonRedactMatchers).toContain(nanoMatcher);
  });
});
