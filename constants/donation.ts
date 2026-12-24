// Source: Form 10AC (80G approval order, 06-10-2021). Bank account number and IFSC were read from a photo of the
// trust's SBI cheque (Karaundi Branch, Varanasi, current a/c) sent by the client - re-confirm them with the trust.
// NOTE: the 80G order covers AY 2022-23 to AY 2026-27. Confirm renewal with the trust before relying on the badge.
export const TRUST_NAME = "Sri Ram Maruti Dham Trust";

export const BANK_DETAILS = {
  accountName: "SRI RAM MARUTI DHAM TRUST",
  bank: "State Bank of India",
  accountNumber: "39494799431",
  ifsc: "SBIN0016814",
};

export const TAX_80G = {
  label: "80G Approved",
  urn: "AAWTS3125QF20216",
};

// UPI details supplied by the client (the poster QR decodes to this same ID).
// NOTE: this is Swami ji's own UPI ID (phone number), not a trust bank account - confirm with the trust how
// 80G receipts are handled for UPI donations. If the ID changes, regenerate public/assets/upi-qr.svg
// (the QR content is exactly UPI_LINK below).
export const UPI = {
  id: "9415818661@upi",
  name: "Swami Jagdish Das Ji",
};

export const UPI_LINK = `upi://pay?pa=${UPI.id}&pn=${encodeURIComponent(UPI.name)}&cu=INR`;
