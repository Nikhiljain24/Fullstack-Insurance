import { Role, PolicyStatus } from '../src/generated/prisma/client';
import prisma from '../src/lib/prisma';

async function main() {
  console.log('Seeding database...');

  // 1. Create a SuperAdmin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@insurance.com' },
    update: {},
    create: {
      email: 'admin@insurance.com',
      password: 'admin', // Simple password for now, in prod MUST be hashed
      name: 'SuperAdmin Admin',
      role: Role.SUPERADMIN,
    },
  });

  // 2. Create an Agent user
  const agent = await prisma.user.upsert({
    where: { email: 'agent@insurance.com' },
    update: {},
    create: {
      email: 'agent@insurance.com',
      password: 'agent', // Simple password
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
