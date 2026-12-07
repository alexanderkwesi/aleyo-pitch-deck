require("dotenv/config");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const name = "Jane Doe";
  const email = "jane@example.com";
  const company = "Acme Inc.";

  const entry = await prisma.waitlist.create({
    data: { name, email, company },
  });

  console.log("Created waitlist entry:", entry.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
