import db from "@/lib/db";

export const getAllSpaces = async () => {
  return db.spaces.findMany({
    include : {bookings : true}
  });
};

export const getSpaceById = async (id: number) => {
  const space = await db.spaces.findUnique({
    where: { id },
    include: {
        bookings : true
    }
  });
  if (!space) return null;
  return space;
};
