/**
 * Textos del formulario de donaciones de Haciendo Camino en español (/donar,
 * /donar-simple) e inglés (/en/donate, /en/donate-simple).
 *
 * Todo lo que ve el donante sale de acá. Los componentes lo piden con
 * `useHcText()` (composables/useHcText.ts), que elige el idioma según la ruta.
 *
 * Qué NO se traduce:
 *   - los valores que viajan al backend (`"Mensual"`, `"Única vez"`,
 *     `"Pasaporte"`): solo cambia la etiqueta que se muestra;
 *   - los mensajes de error que devuelve el backend (vienen de Salesforce y
 *     salen tal cual en cualquier idioma).
 */
import {
  HC_CUSTOM_DESCRIPTION,
  HC_FREQUENCIES,
  type HcDocumentType,
  type HcFrequency,
} from "~/data/hc-donar";

export type HcLang = "es" | "en";

export interface HcText {
  lang: HcLang;
  /** Formato de números (separador de miles) para montos. */
  numberLocale: string;
  /** Símbolo de los montos: "$" en español; "AR$" en inglés (fuera de Argentina "$" se lee como dólares). */
  currencySymbol: string;
  /**
   * Idioma que se le pide al SDK de Debi para SUS mensajes (errores de
   * validación del campo de tarjeta). Las etiquetas y placeholders van por
   * `payment.card` / `payment.cbu`, que sí se traducen siempre.
   * Si Debi confirma que soporta inglés, cambiar "es-AR" por "en" en `en`.
   */
  debiLocale: string;
  pageTitle: string;

  frequencies: Record<HcFrequency, { label: string; short: string; summary: string; select: string }>;
  frequencyTabsLabel: string;
  /** Descripciones de los montos sugeridos, por posición; null = las de `HC_PRESETS`. */
  presetDescriptions: string[] | null;
  customDescription: string;
  docTypes: Record<HcDocumentType, string>;

  amount: {
    heading: string;
    legend: string;
    donate: string;
    intlCards: string;
    otherAmount: string;
    enterAmount: string;
    customPlaceholder: string;
    edit: string;
    chooseError: string;
    customEmpty: string;
    customMin: (min: string) => string;
  };

  personal: {
    heading: string;
    firstName: string;
    lastName: string;
    docType: string;
    docNumber: string;
    email: string;
    phoneCode: string;
    phone: string;
    firstNamePlaceholder: string;
    lastNamePlaceholder: string;
    docPlaceholder: Record<"DNI" | "Pasaporte" | "other", string>;
    emailPlaceholder: string;
    phonePlaceholder: string;
    back: string;
    next: string;
    firstNameError: string;
    lastNameError: string;
    emailError: string;
    emailInvalid: string;
  };

  validation: {
    docEmpty: string;
    docDni: string;
    docCuit: (type: string) => string;
    docPassport: string;
    phoneCode: string;
    phoneEmpty: string;
    phoneAr: string;
    phoneInvalid: string;
  };

  payment: {
    heading: string;
    tabsLabel: string;
    methodLabels: { card: string; cbu: string };
    /** Etiquetas cortas (tabs del diseño simple). */
    methodShort: { card: string; cbu: string };
    cbuHint: string;
    legalReceipt: string;
    legalDeductible: string;
    back: string;
    confirmShort: string;
    confirmLong: string;
    cardEmpty: string;
    cbuEmpty: string;
    sdkError: string;
    networkError: string;
    card: {
      numberLabel: string;
      numberPlaceholder: string;
      expirationLabel: string;
      expirationPlaceholder: string;
      securityCodeLabel: string;
      securityCodePlaceholder: string;
      supportedNetworksPrefix: string;
    };
    cbu: { numberLabel: string; numberPlaceholder: string };
  };

  flow: {
    stepLabels: { monto: string; datos: string; pago: string; gracias: string };
    processing: string;
    thanksLine1: string;
    thanksLine2: string;
    thanksTitle: string;
    thanksBody: string;
    saveFailed: string;
    saveFailedRetry: string;
    finalizeFailed: string;
    finalizeFailedRetry: string;
    lostContact: string;
    lostContactBack: string;
  };

  simple: {
    frequencyLabel: string;
    amountLabel: string;
    chooseAmount: string;
    otherAmountOption: string;
    docNumber: string;
    phoneLabel: string;
    methodsLabel: string;
    donate: string;
    donating: string;
    required: string;
    secure: string;
  };
}

const es: HcText = {
  lang: "es",
  numberLocale: "es-AR",
  currencySymbol: "$",
  debiLocale: "es-AR",
  pageTitle: "Doná a Haciendo Camino",

  frequencies: {
    Mensual: {
      label: HC_FREQUENCIES[0].label,
      short: HC_FREQUENCIES[0].short,
      summary: HC_FREQUENCIES[0].summary,
      select: "Todos los meses",
    },
    "Única vez": {
      label: HC_FREQUENCIES[1].label,
      short: HC_FREQUENCIES[1].short,
      summary: HC_FREQUENCIES[1].summary,
      select: "Una sola vez",
    },
  },
  frequencyTabsLabel: "Frecuencia de la donación",
  presetDescriptions: null,
  customDescription: HC_CUSTOM_DESCRIPTION,
  docTypes: { DNI: "DNI", CUIT: "CUIT", CUIL: "CUIL", Pasaporte: "Pasaporte" },

  amount: {
    heading: "Elegí tu donación",
    legend: "Monto de la donación",
    donate: "Donar",
    intlCards: "Este formulario permite tarjetas internacionales",
    otherAmount: "otro monto",
    enterAmount: "Ingresá el monto",
    customPlaceholder: "Ej. 15.000",
    edit: "Editar monto",
    chooseError: "Elegí el monto que querés donar.",
    customEmpty: "Ingresá el monto que querés donar.",
    customMin: (min) => `El monto mínimo es ${min}.`,
  },

  personal: {
    heading: "Tus datos",
    firstName: "Nombre",
    lastName: "Apellido",
    docType: "Tipo de documento",
    docNumber: "Número de documento",
    email: "Email",
    phoneCode: "Código",
    phone: "Teléfono",
    firstNamePlaceholder: "Tu nombre",
    lastNamePlaceholder: "Tu apellido",
    docPlaceholder: { DNI: "Ej. 12345678", Pasaporte: "Ej. AAA123456", other: "Ej. 20123456789" },
    emailPlaceholder: "nombre@correo.com",
    phonePlaceholder: "11 1234 5678",
    back: "Volver",
    next: "Siguiente",
    firstNameError: "Ingresá tu nombre.",
    lastNameError: "Ingresá tu apellido.",
    emailError: "Ingresá tu email.",
    emailInvalid: "Revisá el email, parece incompleto.",
  },

  validation: {
    docEmpty: "Ingresá tu número de documento.",
    docDni: "El DNI tiene que tener 7 u 8 números.",
    docCuit: (type) => `El ${type} tiene que tener 11 números, sin guiones.`,
    docPassport: "Revisá el número de pasaporte.",
    phoneCode: "Ej. +54",
    phoneEmpty: "Ingresá tu teléfono.",
    phoneAr: "Código de área sin 0 y número sin 15 (10 números).",
    phoneInvalid: "Revisá el número de teléfono.",
  },

  payment: {
    heading: "Método de pago",
    tabsLabel: "Método de pago",
    methodLabels: { card: "Tarjeta crédito/débito", cbu: "Transferencia" },
    methodShort: { card: "Tarjeta", cbu: "CBU" },
    cbuHint: "Debitamos la donación de tu cuenta bancaria. Ingresá el CBU de una cuenta a tu nombre.",
    legalReceipt:
      "Para donaciones de empresa puedes solicitar el recibo digital indicando la Razón social y CUIT al mail",
    legalDeductible:
      "Las donaciones a Haciendo Camino Asociación Civil son deducibles del Impuesto a las Ganancias según el Art. 81 de la Ley N° 20.628.",
    back: "Volver",
    confirmShort: "Confirmar",
    confirmLong: "donación",
    cardEmpty: "Ingresá el número de tu tarjeta.",
    cbuEmpty: "Ingresá el número de tu CBU.",
    sdkError: "No pudimos cargar el formulario de pago. Recargá la página o probá en unos minutos.",
    networkError: "No pudimos validar los datos de pago. Revisá tu conexión e intentá de nuevo.",
    card: {
      numberLabel: "Número de tarjeta",
      numberPlaceholder: "xxxx xxxx xxxx xxxx",
      expirationLabel: "Vencimiento",
      expirationPlaceholder: "MM/AA",
      securityCodeLabel: "Código de seguridad",
      securityCodePlaceholder: "Ej. 123",
      supportedNetworksPrefix: "Aceptamos",
    },
    cbu: { numberLabel: "Número de CBU", numberPlaceholder: "Ingresá los 22 números de tu CBU" },
  },

  flow: {
    stepLabels: {
      monto: "Paso 1 de 3: elegí tu donación",
      datos: "Paso 2 de 3: tus datos",
      pago: "Paso 3 de 3: método de pago",
      gracias: "¡Muchas gracias por tu ayuda!",
    },
    processing: "Estamos procesando tu donación…",
    thanksLine1: "¡Muchas gracias",
    thanksLine2: "por tu ayuda!",
    thanksTitle: "¡Muchas gracias por tu ayuda!",
    thanksBody: "Registramos tu donación.",
    saveFailed: "No pudimos guardar tus datos. Intentá de nuevo.",
    saveFailedRetry: "No pudimos guardar tus datos. Revisá tu conexión e intentá de nuevo.",
    finalizeFailed: "No pudimos completar tu donación.",
    finalizeFailedRetry: "No pudimos completar tu donación. Revisá los datos de pago e intentá de nuevo.",
    lostContact: "Se perdió la referencia a tus datos. Volvé a intentarlo.",
    lostContactBack: "Se perdió la referencia a tus datos. Volvé al paso anterior y continuá de nuevo.",
  },

  simple: {
    frequencyLabel: "¿Con qué frecuencia querés donar?",
    amountLabel: "Monto de la donación",
    chooseAmount: "Elegí un monto",
    otherAmountOption: "Otro monto",
    docNumber: "Nro. de documento",
    phoneLabel: "Celular (con código de área)",
    methodsLabel: "Método de pago",
    donate: "Donar",
    donating: "Procesando…",
    required: "*Campos obligatorios",
    secure: "El formulario que contiene esta página es seguro, usa tecnología SSL y encriptación de datos.",
  },
};

/**
 * Traducción al inglés. Revisar el copy con Haciendo Camino: es una
 * traducción directa del español.
 */
const en: HcText = {
  lang: "en",
  numberLocale: "en-US",
  currencySymbol: "AR$",
  // Se mantiene es-AR hasta confirmar que el SDK de Debi soporta "en"; ver `HcText.debiLocale`.
  debiLocale: "es-AR",
  pageTitle: "Donate to Haciendo Camino",

  frequencies: {
    Mensual: { label: "Monthly donation", short: "Monthly", summary: "Monthly donation", select: "Every month" },
    "Única vez": { label: "One-time donation", short: "One-time", summary: "One-time donation", select: "One time only" },
  },
  frequencyTabsLabel: "Donation frequency",
  presetDescriptions: [
    "You cover the comprehensive treatment of 1 child.",
    "You cover the nutritional care of 1 child.",
    "1 month of milk for 1 child.",
  ],
  customDescription: "You help reach more families.",
  docTypes: { DNI: "DNI", CUIT: "CUIT", CUIL: "CUIL", Pasaporte: "Passport" },

  amount: {
    heading: "Choose your donation",
    legend: "Donation amount",
    donate: "Donate",
    intlCards: "This form accepts international cards",
    otherAmount: "other amount",
    enterAmount: "Enter the amount",
    customPlaceholder: "e.g. 15,000",
    edit: "Edit amount",
    chooseError: "Choose the amount you want to donate.",
    customEmpty: "Enter the amount you want to donate.",
    customMin: (min) => `The minimum amount is ${min}.`,
  },

  personal: {
    heading: "Your details",
    firstName: "First name",
    lastName: "Last name",
    docType: "Document type",
    docNumber: "Document number",
    email: "Email",
    phoneCode: "Code",
    phone: "Phone",
    firstNamePlaceholder: "Your first name",
    lastNamePlaceholder: "Your last name",
    docPlaceholder: { DNI: "e.g. 12345678", Pasaporte: "e.g. AAA123456", other: "e.g. 20123456789" },
    emailPlaceholder: "name@email.com",
    phonePlaceholder: "11 1234 5678",
    back: "Back",
    next: "Next",
    firstNameError: "Enter your first name.",
    lastNameError: "Enter your last name.",
    emailError: "Enter your email.",
    emailInvalid: "Check your email, it looks incomplete.",
  },

  validation: {
    docEmpty: "Enter your document number.",
    docDni: "The DNI must have 7 or 8 digits.",
    docCuit: (type) => `The ${type} must have 11 digits, without hyphens.`,
    docPassport: "Check your passport number.",
    phoneCode: "e.g. +54",
    phoneEmpty: "Enter your phone number.",
    phoneAr: "Area code without 0 and number without 15 (10 digits).",
    phoneInvalid: "Check your phone number.",
  },

  payment: {
    heading: "Payment method",
    tabsLabel: "Payment method",
    methodLabels: { card: "Credit/debit card", cbu: "Bank transfer" },
    methodShort: { card: "Card", cbu: "CBU" },
    cbuHint: "We debit the donation from your bank account. Enter the CBU of an account in your name.",
    legalReceipt:
      "For corporate donations, you can request a digital receipt by sending the company name (razón social) and CUIT to",
    legalDeductible:
      "Donations to Haciendo Camino Asociación Civil are deductible from income tax (Impuesto a las Ganancias) under Article 81 of Law No. 20,628.",
    back: "Back",
    confirmShort: "Confirm",
    confirmLong: "donation",
    cardEmpty: "Enter your card number.",
    cbuEmpty: "Enter your CBU number.",
    sdkError: "We couldn't load the payment form. Reload the page or try again in a few minutes.",
    networkError: "We couldn't validate your payment details. Check your connection and try again.",
    card: {
      numberLabel: "Card number",
      numberPlaceholder: "xxxx xxxx xxxx xxxx",
      expirationLabel: "Expiration",
      expirationPlaceholder: "MM/YY",
      securityCodeLabel: "Security code",
      securityCodePlaceholder: "e.g. 123",
      supportedNetworksPrefix: "We accept",
    },
    cbu: { numberLabel: "CBU number", numberPlaceholder: "Enter the 22 digits of your CBU" },
  },

  flow: {
    stepLabels: {
      monto: "Step 1 of 3: choose your donation",
      datos: "Step 2 of 3: your details",
      pago: "Step 3 of 3: payment method",
      gracias: "Thank you so much for your help!",
    },
    processing: "We're processing your donation…",
    thanksLine1: "Thank you so much",
    thanksLine2: "for your help!",
    thanksTitle: "Thank you so much for your help!",
    thanksBody: "We've registered your donation.",
    saveFailed: "We couldn't save your details. Please try again.",
    saveFailedRetry: "We couldn't save your details. Check your connection and try again.",
    finalizeFailed: "We couldn't complete your donation.",
    finalizeFailedRetry: "We couldn't complete your donation. Check your payment details and try again.",
    lostContact: "We lost the reference to your details. Please try again.",
    lostContactBack: "We lost the reference to your details. Go back to the previous step and continue again.",
  },

  simple: {
    frequencyLabel: "How often would you like to donate?",
    amountLabel: "Donation amount",
    chooseAmount: "Choose an amount",
    otherAmountOption: "Other amount",
    docNumber: "Document number",
    phoneLabel: "Mobile (with area code)",
    methodsLabel: "Payment method",
    donate: "Donate",
    donating: "Processing…",
    required: "*Required fields",
    secure: "The form on this page is secure: it uses SSL technology and data encryption.",
  },
};

export const HC_TEXT: Record<HcLang, HcText> = { es, en };
