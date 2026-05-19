import { Role, PolicyStatus } from '../src/generated/prisma/client';
import prisma from '../src/lib/prisma';
import bcrypt from 'bcryptjs';

async function main() {
  console.log('Seeding database with hashed passwords...');

  // 1. Create a SuperAdmin user with hashed password
  const adminPassword = await bcrypt.hash('admin', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@insurance.com' },
    update: { password: adminPassword },
    create: {
      email: 'admin@insurance.com',
      password: adminPassword,
      name: 'SuperAdmin Admin',
      role: Role.SUPERADMIN,
    },
  });

  // 2. Create an Agent user with hashed password
  const agentPassword = await bcrypt.hash('agent', 10);
  const agent = await prisma.user.upsert({
    where: { email: 'agent@insurance.com' },
    update: { password: agentPassword },
    create: {
      email: 'agent@insurance.com',
      password: agentPassword,
      name: 'Rahul Agent',
      role: Role.AGENT,
    },
  });

  // 3. Create sample policies for the Agent
  await prisma.policy.upsert({
    where: { policyNumber: 'POL-1001' },
    update: {},
    create: {
      policyNumber: 'POL-1001',
      clientName: 'Rahul Sharma',
      type: 'Life Insurance',
      status: PolicyStatus.APPROVED,
      premium: 12000,
      startDate: new Date('2024-01-01'),
      endDate: new Date('2025-01-01'),
      agentId: agent.id,
    },
  });

  await prisma.policy.upsert({
    where: { policyNumber: 'POL-1002' },
    update: {},
    create: {
      policyNumber: 'POL-1002',
      clientName: 'Priya Singh',
      type: 'Health Insurance',
      status: PolicyStatus.SUBMITTED,
      premium: 8000,
      startDate: new Date('2023-06-15'),
      endDate: new Date('2024-06-15'),
      agentId: agent.id,
    },
  });

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
