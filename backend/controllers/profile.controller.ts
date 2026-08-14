import profileData from '../data/profile.json' with { type: 'json' };
import type { MentorProfile } from '../models/index.ts';

export const getProfile = (): MentorProfile => {
  return profileData as MentorProfile;
};
