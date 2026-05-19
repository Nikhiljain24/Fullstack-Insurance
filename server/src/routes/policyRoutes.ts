import express from 'express';
import { getPolicies, createPolicy, updatePolicyStatus } from '../controllers/policyController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { Role } from '../generated/prisma/client';

export const policyRouter = express.Router();

// All policy routes require authentication
policyRouter.use(authenticate);

// 1. GET: Agents and Admins can view policies
policyRouter.get('/', authorize([Role.AGENT, Role.ADMIN]), getPolicies);

// 2. POST: Only Agents can create new policy drafts
policyRouter.post('/', authorize([Role.AGENT]), createPolicy);

// 3. PUT: Only Admins can update the status (e.g., Approve/Reject)
policyRouter.put('/:id/status', authorize([Role.ADMIN]), updatePolicyStatus);

export default policyRouter;
