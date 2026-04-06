import express from 'express';
export const policyRouter = express.Router();
import { getPolicies, createPolicy, updatePolicyStatus } from '../controllers/policyController';

policyRouter.get('/', getPolicies);
policyRouter.post('/', createPolicy);
policyRouter.put('/:id/status', updatePolicyStatus);

export default policyRouter;
