import { Request, Response } from 'express';
import prisma from '../lib/prisma';
import { PolicyStatus } from '../generated/prisma/client';

// 1. GET /policies
export const getPolicies = async (req: Request, res: Response) => {
  try {
    const policies = await prisma.policy.findMany({
      include: { 
        agent: {
          select: { name: true, email: true }
        }
      }
    });
    res.json(policies);
  } catch (error) {
    console.error('Error fetching policies:', error);
    res.status(500).json({ message: 'Error fetching policies' });
  }
};

// 2. POST /policies
export const createPolicy = async (req: Request, res: Response) => {
  try {
    const { clientName, type, premium, agentId, startDate, endDate } = req.body;

    // Check if agent exists
    const agent = await prisma.user.findUnique({ where: { id: agentId } });
    if (!agent) {
      return res.status(404).json({ message: 'Agent not found' });
    }

    const newPolicy = await prisma.policy.create({
      data: {
        policyNumber: `POL-${Math.floor(1000 + Math.random() * 9000)}`,
        clientName,
        type,
        status: PolicyStatus.SUBMITTED,
        premium: parseFloat(premium),
        startDate: startDate ? new Date(startDate) : new Date(),
        endDate: endDate ? new Date(endDate) : new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
        agentId: agentId,
      },
      include: {
        agent: { select: { name: true } }
      }
    });

    res.status(201).json(newPolicy);
  } catch (error) {
    console.error('Failed to create policy:', error);
    res.status(400).json({ message: 'Failed to create policy', error: (error as Error).message });
  }
};

// 3. PUT /policies/:id/status
export const updatePolicyStatus = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    if (!Object.values(PolicyStatus).includes(status as PolicyStatus)) {
        return res.status(400).json({ message: `Invalid status: ${status}. Expected: ${Object.values(PolicyStatus).join(', ')}` });
    }

    const updatedPolicy = await prisma.policy.update({
      where: { id: id as string },
      data: { status: status as PolicyStatus },
    });
    res.json(updatedPolicy);
  } catch (error) {
    console.error('Error updating policy status:', error);
    res.status(404).json({ message: 'Policy not found or update failed' });
  }
};