import db from "@/lib/db";
import type { CreateBookingDto, UpdateBookingDto } from "@/dtos/bookings.dot";

export const getAllBookings = async (userId: string) => {
  return db.bookings.findMany({
    where: { userId },
  });
};

export const getBookingById = async (id: number, userId: string) => {
  const booking = await db.bookings.findUnique({
    where: { id },
  });
  if (!booking || booking.userId !== userId) return null;
  return booking;
};

export const createBooking = async (userId: string, data: CreateBookingDto) => {
  return db.bookings.create({
    data: {
      startDate: data.startDate,
      endDate: data.endDate,
      spaceId: data.spaceId,
      userId,
    },
  });
};

export const updateBooking = async (
  id: number,
  userId: string,
  data: UpdateBookingDto,
) => {
  const existing = await db.bookings.findUnique({ where: { id } });
  if (!existing || existing.userId !== userId) return null;

  return db.bookings.update({
    where: { id },
    data: {
      startDate: data.startDate,
      endDate: data.endDate,
      spaceId: data.spaceId,
      userId,
    },
  });
};

export const deleteBooking = async (id: number, userId: string) => {
  const existing = db.bookings.findUnique({ where: { id } });
  if (!existing || existing.userId !== userId) return null;

  await db.bookings.delete({ where: { id } });
  return true;
};
