import { Router } from 'express';
import { uploadDocument, getDocuments } from '../controllers/documents.js';
import multer from 'multer';

const upload = multer({ dest: 'uploads/' });

const router = Router();

router.post('/', upload.single('file'), uploadDocument);
router.get('/', getDocuments);

export default router;
