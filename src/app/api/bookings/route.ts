import { db } from "@/db";
import { bookingRequests } from "@/db/schema";
import { bookingDateLimits, services, timePreferences } from "@/lib/salon";

export const runtime = "nodejs";

const bodyLimit = 8192;
const invalid = (error: string, status = 400) => Response.json({ error }, { status });

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return invalid("Please submit your request using the booking form.", 415);
  }
  if (Number(request.headers.get("content-length")) > bodyLimit) {
    return invalid("This request is too long.", 413);
  }

  let input: unknown;
  try {
    const raw = await request.text();
    if (raw.length > bodyLimit) return invalid("This request is too long.", 413);
    input = JSON.parse(raw);
  } catch {
    return invalid("We couldn’t read your request. Please try again.");
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return invalid("Please fill out the booking form first.");
  }

  const fields = input as Record<string, unknown>;
  const read = (key: string) => typeof fields[key] === "string" ? fields[key].trim() : "";
  const service = read("service");
  const preferredDate = read("preferredDate");
  const preferredTime = read("preferredTime");
  const name = read("name");
  const phone = read("phone");
  const notes = read("notes");

  if (!services.some((item) => item.id === service)) {
    return invalid("Please choose a service from the menu.");
  }
  if (!timePreferences.some((item) => item.id === preferredTime)) {
    return invalid("Please choose a time preference.");
  }

  const { min, max } = bookingDateLimits();
  const date = new Date(`${preferredDate}T00:00:00Z`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate) ||
    preferredDate < min || preferredDate > max ||
    Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== preferredDate
  ) {
    return invalid("Please pick a date between today and the next 90 days.");
  }

  if (!name || name.length > 100 || /\p{Cc}/u.test(name)) {
    return invalid("Please enter your name.");
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phone.length > 26 || !/^\+?[\d() .-]+$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    return invalid("Please enter a valid contact number.");
  }
  if (notes.length > 500 || notes.includes("\u0000")) {
    return invalid("Please keep your notes to 500 characters or fewer.");
  }

  try {
    await db.insert(bookingRequests).values({ service, preferredDate, preferredTime, name, phone, notes: notes || null });
    return Response.json({ ok: true }, { status: 201 });
  } catch {
    return invalid("We couldn’t save your request right now. Please try again or call the salon.", 503);
  }
}
