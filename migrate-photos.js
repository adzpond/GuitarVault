// migrate-photos.js
// Reads PhotoPath values from the C# SQL Server database and updates the
// corresponding Guitar records in the Prisma SQLite database.
// Also serves as a standalone reference for which guitar maps to which photo.

const sql = require('mssql');
const { PrismaClient } = require('@prisma/client');
const path = require('path');

const prisma = new PrismaClient();

const sqlConfig = {
  user: 'sa',
  password: 'GuitarVault123!',
  server: 'localhost',
  port: 1433,
  database: 'GuitarVault',
  options: { trustServerCertificate: true, encrypt: false },
};

async function main() {
  console.log('Connecting to SQL Server...');
  await sql.connect(sqlConfig);

  // Fetch all guitars with photos from SQL Server
  const result = await sql.query(
    `SELECT Id, Brand, Model, PhotoPath FROM guitars WHERE PhotoPath IS NOT NULL AND PhotoPath != ''`
  );
  const rows = result.recordset;
  console.log(`Found ${rows.length} guitar(s) with photos in SQL Server.\n`);

  // Fetch all migrated guitars from SQLite (we match by brand+model order they were inserted)
  // SQL Server IDs are stored as the original sequential IDs (1,5,6,7,8,9,10,11)
  // We need to get the Prisma guitars and figure out the mapping.
  // The safest approach: re-query SQL Server for ALL guitars to know insert order,
  // then match to Prisma records by brand+model+year.
  const allSql = await sql.query(
    `SELECT Id, Brand, Model, Variant, YearOfManufacture, PhotoPath FROM guitars ORDER BY Id`
  );
  const allRows = allSql.recordset;

  const allPrisma = await prisma.guitar.findMany({ orderBy: { id: 'asc' } });

  let updated = 0;

  for (const sqlRow of allRows) {
    if (!sqlRow.PhotoPath) continue;

    // Extract just the filename from the stored path (handles both / and \ separators)
    const filename = path.basename(sqlRow.PhotoPath.replace(/\\/g, '/'));

    // The public URL path that Next.js will serve
    const publicPhotoPath = `/uploads/${filename}`;

    // Match Prisma record by brand + model + variant + year (best available key)
    const match = allPrisma.find(
      g =>
        g.brand === sqlRow.Brand &&
        g.model === sqlRow.Model &&
        (sqlRow.Variant ? g.variant === sqlRow.Variant : true) &&
        (sqlRow.YearOfManufacture ? g.yearOfManufacture === sqlRow.YearOfManufacture : true)
    );

    if (!match) {
      console.log(`  ⚠ No Prisma match for SQL row #${sqlRow.Id}: ${sqlRow.Brand} ${sqlRow.Model}`);
      continue;
    }

    await prisma.guitar.update({
      where: { id: match.id },
      data: { photoPath: publicPhotoPath },
    });

    updated++;
    console.log(`  ✓ Guitar #${match.id} (${match.brand} ${match.model}) → ${publicPhotoPath}`);
  }

  console.log(`\nPhoto migration complete: ${updated} record(s) updated.`);
}

main()
  .catch(console.error)
  .finally(async () => {
    await sql.close();
    await prisma.$disconnect();
  });
