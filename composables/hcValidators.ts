/**
 * Validaciones del formulario de donaciones de Haciendo Camino.
 * Las usan los dos diseños (/donar y /donar-simple) para que los mensajes y
 * las reglas sean siempre los mismos.
 */
import type { HcDocumentType } from "~/data/hc-donar";
import type { HcText } from "~/data/hc-i18n";
import { validateCuil } from "~/composables/validators";

export function digits(v: string): string {
  return v.replace(/\D/g, "");
}

export function docError(type: HcDocumentType, raw: string, t: HcText): string | undefined {
  const value = type === "Pasaporte" ? raw.replace(/[\s.-]/g, "").toUpperCase() : digits(raw);
  if (!value) return t.validation.docEmpty;
  if (type === "DNI" && !/^\d{7,8}$/.test(value)) return t.validation.docDni;
  if ((type === "CUIT" || type === "CUIL") && !validateCuil(value)) {
    return t.validation.docCuit(type);
  }
  if (type === "Pasaporte" && !/^[A-Z0-9]{6,13}$/.test(value)) return t.validation.docPassport;
  return undefined;
}

export function phoneError(code: string, phone: string, t: HcText): { code?: string; phone?: string } {
  const out: { code?: string; phone?: string } = {};
  if (!/^\+?\d{1,4}$/.test(code.trim())) out.code = t.validation.phoneCode;
  const n = digits(phone);
  const isAr = digits(code) === "54";
  if (!n) out.phone = t.validation.phoneEmpty;
  else if (isAr && n.length !== 10) out.phone = t.validation.phoneAr;
  else if (!isAr && (n.length < 6 || n.length > 14)) out.phone = t.validation.phoneInvalid;
  return out;
}
