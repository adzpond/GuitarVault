// migrate-guitars.js
// Reads all guitar records from the C# SQL Server database and inserts them
// into the new Prisma SQLite database.

const sql = require('mssql');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const sqlConfig = {
  user: 'sa',
  password: 'GuitarVault123!',
  server: 'localhost',
  port: 1433,
  database: 'GuitarVault',
  options: {
    trustServerCertificate: true,
    encrypt: false,
  },
};

async function main() {
  console.log('Connecting to SQL Server...');
  await sql.connect(sqlConfig);
  console.log('Connected.');

  // Inspect what tables/columns exist
  const tableCheck = await sql.query`
    SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE'
  `;
  console.log('Tables:', tableCheck.recordset.map(r => r.TABLE_NAME));

  // Try 'guitars' table (from [Table("guitars")] attribute in C# model)
  let rows;
  try {
    const result = await sql.query`
      SELECT Id, Brand, Model, Variant, Colour, PickupConfiguration,
             SerialNumber, YearOfManufacture, PhotoPath
      FROM guitars
    `;
    rows = result.recordset;
  } catch (e) {
    // Try capitalised table name
    const result = await sql.query`
      SELECT Id, Brand, Model, Variant, Colour, PickupConfiguration,
             SerialNumber, YearOfManufacture, PhotoPath
      FROM Guitars
    `;
    rows = result.recordset;
  }

  console.log(`Found ${rows.length} guitar record(s) in SQL Server.`);

  if (rows.length === 0) {
    console.log('Nothing to migrate.');
    return;
  }

  let inserted = 0;
  let skipped = 0;

  for (const row of rows) {
    try {
      await prisma.guitar.create({
        data: {
          brand: row.Brand || 'Unknown',
          model: row.Model || 'Unknown',
          variant: row.Variant ?? null,
          colour: row.Colour ?? null,
          pickupConfiguration: row.PickupConfiguration ?? null,
          serialNumber: row.SerialNumber ?? null,
          yearOfManufacture: row.YearOfManufacture ?? null,
          photoPath: row.PhotoPath ?? null,
        }
      });
      inserted++;
      console.log(`  ✓ #${row.Id}: ${row.Brand} ${row.Model}`);
    } catch (err) {
      console.error(`  ✗ #${row.Id}: ${err.message}`);
      skipped++;
    }
  }

  console.log(`\nMigration complete: ${inserted} inserted, ${skipped} skipped.`);
}

main()
  .catch(console.error)
  .finally(async () => {
    await sql.close();
    await prisma.$disconnect();
  });
