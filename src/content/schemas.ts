import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "status": z.string(),
      "prompt": z.string(),
      "headline": z.string(),
      "message": z.string(),
      "footer": z.string()
    })
  }
};
export type Schemas = typeof schemas;