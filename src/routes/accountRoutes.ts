import { Router, Request, Response } from 'express';
import { AccountLedger } from '../models/AccountLedger.js';

const router = Router();

// GET all ledger entries
router.get('/', async (req: Request, res: Response) => {
  try {
    const accounts = await AccountLedger.find().sort({ accountCode: 1 });
    res.json(accounts);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching accounts', error: err });
  }
});

// POST new account entry
router.post('/', async (req: Request, res: Response) => {
  try {
    const newAccount = new AccountLedger(req.body);
    const saved = await newAccount.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Creation failed', error: err });
  }
});

export default router;