const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
 // Create a new author
await prisma.waitlist.create({
  data: {
    name,
    email,
    company
  }
});
main()
 .catch((e) => console.error(e))
 .finally(async () => {
   await prisma.$disconnect();
 });
}