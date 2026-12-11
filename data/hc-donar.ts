/**
 * Configuración del formulario de donaciones de Haciendo Camino (/donar).
 * Montos, textos y opciones que HC puede pedir cambiar están todos acá.
 */

/** Valores que viajan al backend: no cambiarlos (ver HC.md, sección 4). */
export type HcFrequency = "Mensual" | "Única vez";

export const HC_FREQUENCIES: { value: HcFrequency; label: string; short: string; summary: string }[] = [
  { value: "Mensual", label: "Donación mensual", short: "Mensual", summary: "Donación mensual" },
  { value: "Única vez", label: "Donación única", short: "Única", summary: "Donación única" },
];

export type HcAmountColor = "green" | "blue" | "orange";

export interface HcPreset {
  value: number;
  color: HcAmountColor;
  description: string;
}

/**
 * Montos sugeridos, de mayor a menor (los mismos para las dos frecuencias).
 * Color y descripción van con la posición: los valores los puede pisar el
 * sitio de WordPress con `?montos=50000,38000,25000` (opciones ACF, se
 * actualizan cada 4 meses); ver `hcPresets`.
 * `HC_DEFAULT_AMOUNT` es el que arranca elegido (null: ninguno).
 */
export const HC_PRESETS: HcPreset[] = [
  { value: 50000, color: "orange", description: "Cubrís el tratamiento integral de 1 niño." },
  { value: 38000, color: "blue", description: "Cubrís la atención nutricional de 1 niño. " },
  { value: 25000, color: "green", description: "1 mes de leche para 1 niño. " },
];

/** Tope de seguridad para los montos que llegan por URL. */
const HC_MAX_PRESET = 10_000_000;

/**
 * Montos sugeridos a partir del parámetro `montos` de la URL
 * ("50000,38000,25000"). Si falta o no es válido (cantidad distinta, no
 * numérico, repetido, menor al mínimo) se usan los de `HC_PRESETS`.
 */
export function hcPresets(param: string | null | undefined): HcPreset[] {
  if (!param) return HC_PRESETS;
  const values = param.split(",").map((v) => Number(v.trim()));
  const valid =
    values.length === HC_PRESETS.length &&
    new Set(values).size === values.length &&
    values.every((v) => Number.isInteger(v) && v >= HC_MIN_AMOUNT && v <= HC_MAX_PRESET);
  return valid ? HC_PRESETS.map((p, i) => ({ ...p, value: values[i] })) : HC_PRESETS;
}

export const HC_DEFAULT_AMOUNT: number | null = null;
export const HC_CUSTOM_DESCRIPTION = "Ayudás a llegar a más familias.";

/** Mínimo de "otro monto" (el del flujo original; falta que HC lo confirme). */
export const HC_MIN_AMOUNT = 2300;

export const HC_DOCUMENT_TYPES = ["DNI", "CUIT", "CUIL", "Pasaporte"] as const;
export type HcDocumentType = (typeof HC_DOCUMENT_TYPES)[number];

/**
 * Vencimiento y código de seguridad de la tarjeta.
 * HC decidió no pedirlos (19/11): el débito recurrente solo usa el número, y
 * Debi tokeniza igual (probado en la cuenta test con 4242…, 201 sin vencimiento).
 *   - "hidden": no se muestran ni se mandan (lo que usa HC).
 *   - "auto": los pide si la cuenta de Debi los marca en `card.required_fields`.
 *   - "optional" / "required": fuerza ese comportamiento.
 */
export const HC_CARD_EXTRA_FIELDS: "auto" | "hidden" | "optional" | "required" = "hidden";

/**
 * Medios de pago del paso 3, en orden. "card" = tarjeta crédito/débito,
 * "cbu" = transferencia (débito por CBU). El 20/11 HC pidió sacarla y se
 * volvió a ofrecer; para sacarla de nuevo, dejar solo "card" (o mandar
 * `?medios=card` desde WordPress).
 * Con un solo medio no se muestran tabs.
 */
export const HC_PAYMENT_METHODS: ("card" | "cbu")[] = ["card", "cbu"];

/**
 * Medios de pago a partir del parámetro `medios` de la URL ("card",
 * "card,cbu"). Lo manda WordPress (opción ACF global) para que los dos
 * diseños del formulario ofrezcan siempre lo mismo. Si falta o no es válido
 * (valor desconocido, repetido, más de dos) se usan los de
 * `HC_PAYMENT_METHODS`.
 */
export function hcPaymentMethods(param: string | null | undefined): ("card" | "cbu")[] {
  if (!param) return HC_PAYMENT_METHODS;
  const values = param.split(",").map((v) => v.trim().toLowerCase());
  const valid =
    values.length > 0 &&
    values.length <= 2 &&
    new Set(values).size === values.length &&
    values.every((v) => v === "card" || v === "cbu");
  return valid ? (values as ("card" | "cbu")[]) : HC_PAYMENT_METHODS;
}

export const HC_RECEIPTS_EMAIL = "facturacion@haciendocamino.org.ar";

/** `locale`: formato de miles ("es-AR" → 50.000, "en-US" → 50,000); `symbol`: "$" o "AR$" (ver `HcText.currencySymbol`). */
export function formatHcMoney(value: number, locale = "es-AR", symbol = "$"): string {
  return `${symbol} ${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value)}`;
}
