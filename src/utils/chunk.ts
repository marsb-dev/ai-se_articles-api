const CHUNK_SIZE = 500;

export const chunkText = (text: string): string[] => {
  // TODO: implement
  const chunks: string[] = [];

  // Iterate through the text, adding CHUNK_SIZE to the i at each iteration
  for (let i = 0; i < text.length; i += CHUNK_SIZE) {
    // Push the corresponding slice of text onto the chunks array
    chunks.push(text.slice(i, i + CHUNK_SIZE));
  }

  return chunks;
};
