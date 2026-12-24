import type { Request, Response } from 'express';
import { readFileSync } from 'fs';
import { PDFParse } from 'pdf-parse';
import Document from '../models/document.js';
import Chunk from '../models/chunk.js';
import { chunkText } from '../utils/chunk.js';
import { createEmbedding } from '../utils/embeddings.js';

export const uploadDocument = async (req: Request, res: Response) => {
  if (!req.file) {
    // TODO - 400 { success: false, data: null, error: { message: 'File is required' } }
    res.status(400).json({
      success: false,
      data: null,
      error: { message: 'File is required' },
    });
    return;
  }

  // Parse the file
  const buffer = readFileSync(req.file.path);
  const parser = new PDFParse({ data: buffer });
  const { text } = await parser.getText();

  // Chunk the text
  const chunks = chunkText(text);

  // Extract the title from the body, or req.file.originalname
  const title = req.body.title || req.file.originalname;

  // Create a Document document. See the models/document.ts
  const document = await Document.create({
    title,
    fileName: req.file.originalname,
  });

  // For each chunk, create a Chunk document see models/chunk.ts
  await Promise.all(
    chunks.map(async (chunk) =>
      Chunk.create({
        documentId: document.id,
        text: chunk,
        embedding: await createEmbedding(chunk), // placeholder — real embeddings added in the next lesson
      }),
    ),
  );

  // TODO - 201 response
  res.status(201).json({
    success: true,
    data: document,
    error: null,
  });
};

export const getDocuments = async (_req: Request, res: Response) => {
  const documents = await Document.find({});
  res.status(200).json({
    success: true,
    error: null,
    data: documents,
  });
};
