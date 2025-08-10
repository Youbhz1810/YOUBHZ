import NextAuth from 'next-auth'
import EmailProvider from 'next-auth/providers/email'
export const { handlers, auth } = NextAuth({
  providers: [EmailProvider({ server: process.env.EMAIL_SERVER || '', from: process.env.EMAIL_FROM || 'no-reply@example.com' })],
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET,
})
