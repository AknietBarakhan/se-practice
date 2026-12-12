import type { Room } from './rooms';
import type { ReasonCode } from './explain';

type BookingRequest = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
};

// Same rules and the same order as the old canBook.
export function availabilityReason({ start, end, now, blocked, bookings }: BookingRequest): ReasonCode {
  if (!(0 <= start && start < end && end <= 1440)) return 'invalid_time';
  if (!(start > now)) return 'past_time';
  if (end - start > 120) return 'too_long';
  if (blocked) return 'room_blocked';
  for (const b of bookings) {
    if (start < b.end && end > b.start) return 'overlap';
  }
  return 'available';
}

export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}

export type Interval = { start: number; end: number };

export function reasonForRoom(
  rooms: Room[],
  roomId: string,
  request: { start: number; end: number; now: number }
): ReasonCode | null {
  const room = rooms.find((r) => r.id === roomId);
  if (!room) return null;
  return availabilityReason({
    start: request.start,
    end: request.end,
    now: request.now,
    blocked: room.blocked,
    bookings: room.bookings,
  });
}

export function checkRoom(
  rooms: Room[],
  roomId: string,
  request: { start: number; end: number; now: number }
): boolean {
  return reasonForRoom(rooms, roomId, request) === 'available';
}