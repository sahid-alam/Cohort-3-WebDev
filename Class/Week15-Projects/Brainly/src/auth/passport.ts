import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { config } from '../config';
import { UserModel } from '../db';

passport.use(
  new GoogleStrategy(
    {
      clientID: config.GOOGLE_CLIENT_ID,
      clientSecret: config.GOOGLE_CLIENT_SECRET,
      callbackURL: config.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Check if user already exists
        let user = await UserModel.findOne({
          googleId: profile.id
        });

        if (user) {
          // User exists, return user
          return done(null, user);
        }

        // Create new user
        user = await UserModel.create({
          googleId: profile.id,
          username: profile.emails?.[0]?.value || profile.displayName,
          email: profile.emails?.[0]?.value,
          displayName: profile.displayName,
          avatar: profile.photos?.[0]?.value,
          // No password for Google users
        });

        return done(null, user);
      } catch (error) {
        return done(error as Error, undefined);
      }
    }
  )
);

export default passport;
