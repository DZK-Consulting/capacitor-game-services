import { describe, expect, it } from 'vitest';

import { GameServicesWeb } from '../src/web';

describe('web fallback', () => {
  it('has no unlocked achievements to report', async () => {
    expect(await new GameServicesWeb().getUnlockedAchievements()).toEqual({ achievementIds: [] });
  });
});
