import { z } from "zod/v4";

export const createBookingShema = z.object({
  endDate: z.coerce.date().optional(),
  startDate: z.coerce.date().optional(),
  spaceId: z.number().int().positive().nullable().optional(),
});
export const updateBookingShema = z.object({
  endDate: z.coerce.date().optional(),
  startDate: z.coerce.date().optional(),
  spaceId: z.number().int().positive().nullable().optional(),
});

export type CreateBookingDto = z.infer<typeof createBookingShema>;
export type UpdateBookingDto = z.infer<typeof updateBookingShema>;
