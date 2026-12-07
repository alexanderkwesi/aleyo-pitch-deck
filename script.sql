datasource db {
 provider = "postgresql"
 url = env("DATABASE_URL")
}
generator client {
 provider = "prisma-client-js"
}
model Waitlist {
  id        String   @id @default(cuid())
  name      String
  email     String   @unique
  company   String?
  createdAt DateTime @default(now())
}