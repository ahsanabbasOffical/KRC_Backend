import { Router, Request, Response } from 'express';
import { Certificate } from '../models/Certificate.js';

const router = Router();

// GET all certificates
router.get('/', async (req: Request, res: Response) => {
  try {
    const certs = await Certificate.find().sort({ createdAt: -1 });
    res.json(certs);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch certificates', error: err });
  }
});

// GET single certificate by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const cert = await Certificate.findById(req.params.id);
    if (!cert) return res.status(404).json({ message: 'Certificate not found' });
    res.json(cert);
  } catch (err) {
    res.status(400).json({ message: 'Invalid ID format' });
  }
});

// POST create new calibration certificate
router.post('/', async (req: Request, res: Response) => {
  try {
    const newCert = new Certificate(req.body);
    const saved = await newCert.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Failed to save certificate', error: err });
  }
});

export default router;