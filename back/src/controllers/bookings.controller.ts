import { Request, Response } from "express";
import { createBookingShema, updateBookingShema } from "@/dtos/bookings.dot";
import * as bookingService from "@/services/bookings.service";

export const getAll = async (req: Request, res: Response) => {
  try {
    const bookings = await bookingService.getAllBookings(req.userId!);
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Erreur server", error });
  }
};

export const getById = async (req: Request, res: Response) => {
  try {
    const booking = await bookingService.getBookingById(
      Number(req.params.id),
      req.userId!,
    );
    if (!booking) {
      return res.status(400).json({ message: "Booking not found" });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: "Erreur server", error });
  }
};

export const create = async (req: Request, res: Response) => {
  try {
    const parsed = createBookingShema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json({ message: "Données invalides", errors: parsed.error.issues });
    }
    const booking = await bookingService.createBooking(
      req.userId!,
      parsed.data,
    );
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: "Erreur server", error });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const parsed = updateBookingShema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json({ message: "Données invalides", errors: parsed.error.issues });
    }
    const booking = await bookingService.updateBooking(
      Number(req.params.id),
      req.userId!,
      parsed.data,
    );
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Erreur server", error });
  }
};

export const remove = async (req : Request, res : Response) => {
    try {
        const result = await bookingService.deleteBooking(Number(req.params.id), req.userId!)
        if(!result){
           return res.status(404).json({message : "Booking not found"}); 
        }
        res.status(204).send()
    } catch (error) {
        res.status(500).json({message : "Erreur server", error});
    }
}
