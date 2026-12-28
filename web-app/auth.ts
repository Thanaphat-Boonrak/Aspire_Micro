import NextAuth from "next-auth";
import Keycloak from "next-auth/providers/keycloak";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    accessToken: string;
    error: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken: string;
    refreshToken: string;
    accessTokenExpires: number;
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Keycloak({
      authorization: {
        params: { scope: "openid profile email offline_access" },
      },
      issuer: process.env.AUTH_KEYCLOAK_ISSUER,
      clientId: process.env.AUTH_KEYCLOAK_ID,
      clientSecret: process.env.AUTH_KEYCLOAK_SECRET,
    }),
  ],
  callbacks: {
    async jwt({ token, account }) {
      const now = Math.floor(Date.now() / 1000);
      if (account && account.access_token && account.refresh_token) {
        token.accessToken = account.access_token;
        token.accessTokenExpires = now + account.expires_in!;
        token.refreshToken = account.refresh_token;
      }
      if (token.accessTokenExpires && now < token.accessTokenExpires) {
        return token;
      }
      try {
        const response = await fetch(
          `${process.env.AUTH_KEYCLOAK_ISSUER}/protocol/openid-connect/token`,
          {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
              grant_type: "refreshToken",
              client_id: process.env.AUTH_KEYCLOAK_ID!,
              client_secret: process.env.AUTH_KEYCLOAK_SECRET!,
              refresh_token: token.refreshToken as string,
            }),
          },
        );
        const refreshed = await response.json();

        if (!response.ok) {
          console.log("Failed to use refresh token to exchange access token");
          token.error = "RefreshAccessTokenError";
          return token;
        }

        token.accessToken = refreshed.access_token;
        token.refreshToken = refreshed.refresh_token;
        token.accessTokenExpires = now + refreshed.expires_in!;
      } catch (error) {
        console.log("Failed to refresh token", error);
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.accessToken = token.accessToken;
      }

      if (token.accessTokenExpires) {
        session.expires = new Date(
          token.accessTokenExpires * 1000,
        ) as unknown as typeof session.expires;
      }
      session.error = token.error as string;

      return session;
    },
  },
});
