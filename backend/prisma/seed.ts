import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding database roles and permissions...');

  // Create permissions
  const permissionsList = [
    { name: 'manage_settings' },
    { name: 'manage_users' },
    { name: 'view_dashboard' },
    { name: 'manage_connections' },
    { name: 'manage_api_keys' },
    { name: 'upload_files' },
  ];

  const dbPermissions: { id: string; name: string }[] = [];
  for (const perm of permissionsList) {
    const dbPerm = await prisma.permission.upsert({
      where: { name: perm.name },
      update: {},
      create: { name: perm.name },
    });
    dbPermissions.push(dbPerm);
    console.log(`Permission upserted: ${perm.name}`);
  }

  // Create roles
  const roles = [
    { name: 'OWNER', permissions: ['manage_settings', 'manage_users', 'view_dashboard', 'manage_connections', 'manage_api_keys', 'upload_files'] },
    { name: 'ADMIN', permissions: ['manage_settings', 'view_dashboard', 'manage_connections', 'manage_api_keys', 'upload_files'] },
    { name: 'MEMBER', permissions: ['view_dashboard', 'upload_files'] },
  ];

  for (const roleInfo of roles) {
    const role = await prisma.role.upsert({
      where: { name: roleInfo.name },
      update: {},
      create: { name: roleInfo.name },
    });

    console.log(`Role upserted: ${roleInfo.name}`);

    // Assign permissions to role
    for (const permName of roleInfo.permissions) {
      const perm = dbPermissions.find((p) => p.name === permName);
      if (perm) {
        await prisma.permissionRole.upsert({
          where: {
            roleId_permissionId: {
              roleId: role.id,
              permissionId: perm.id,
            },
          },
          update: {},
          create: {
            roleId: role.id,
            permissionId: perm.id,
          },
        });
      }
    }
    console.log(`Permissions linked for role: ${roleInfo.name}`);
  }

  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
