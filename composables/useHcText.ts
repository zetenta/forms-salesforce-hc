/**
 * Textos del formulario según el idioma de la ruta.
 *
 * Cada página declara su idioma con `definePageMeta({ hcLang: "en" })`
 * (por defecto, español). Llamar en el `<script setup>` de cada componente;
 * el idioma no cambia durante la vida de la página, así que devuelve el
 * objeto de textos directo (sin ref).
 */
import { HC_TEXT, type HcLang, type HcText } from "~/data/hc-i18n";

declare module "#app" {
  interface PageMeta {
    /** Idioma del formulario de donaciones de HC ("es" por defecto). */
    hcLang?: HcLang;
  }
}

export function useHcLang(): HcLang {
  return useRoute().meta.hcLang === "en" ? "en" : "es";
}

export function useHcText(): HcText {
  return HC_TEXT[useHcLang()];
}
