import { Strategy as GitHubStrategy, Profile } from 'passport-github2';
import { VerifyCallback } from 'passport-oauth2';
import { findByGithubId, createGithubUser } from '../../models/userModel';
import { PassportStrategy } from '../../interfaces/index';

const githubStrategy = new GitHubStrategy(
  {
    clientID:     process.env.GITHUB_CLIENT_ID!,
    clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    callbackURL:  'http://localhost:8000/auth/github/callback',
  },
  (_accessToken: string, _refreshToken: string, profile: Profile, done: VerifyCallback) => {
    let user = findByGithubId(profile.id);
    if (!user) {
      user = createGithubUser({ id: profile.id, displayName: profile.displayName });
    }
    return done(null, user);
  },
);

const passportGitHubStrategy: PassportStrategy = {
  name:     'github',
  strategy: githubStrategy,
};

export default passportGitHubStrategy;
