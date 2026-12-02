<script setup lang="ts">
/**
 * Paso 2 · Datos: nombre, apellido, documento, email y teléfono.
 * Nombre y apellido van separados porque Salesforce los exige así.
 * El padre hace el envío a Salesforce (stage "personal") al recibir `next`.
 */
import { nextTick, reactive } from "vue";
import HcButton from "~/components/hc/HcButton.vue";
import { useHcText } from "~/composables/useHcText";
import { HC_DOCUMENT_TYPES, type HcDocumentType } from "~/data/hc-donar";
import { validateEmail } from "~/composables/validators";
import { docError, phoneError } from "~/composables/hcValidators";

export interface HcPersonalData {
  firstName: string;
  lastName: string;
  docType: HcDocumentType;
  docNumber: string;
  email: string;
  phoneCode: string;
  phone: string;
}

const props = defineProps<{
  modelValue: HcPersonalData;
  uid: string;
  loading?: boolean;
  serverError?: string | null;
}>();
const emit = defineEmits<{
  "update:modelValue": [value: HcPersonalData];
  next: [];
  back: [];
}>();

const t = useHcText();

type Key = "firstName" | "lastName" | "docNumber" | "email" | "phoneCode" | "phone";
const errors = reactive<Partial<Record<Key, string>>>({});
const ORDER: Key[] = ["firstName", "lastName", "docNumber", "email", "phoneCode", "phone"];

function set<K extends keyof HcPersonalData>(key: K, value: HcPersonalData[K]) {
  emit("update:modelValue", { ...props.modelValue, [key]: value });
  if (key in errors) delete errors[key as Key];
}

function validate(): boolean {
  for (const k of ORDER) delete errors[k];
  const d = props.modelValue;
  if (!d.firstName.trim()) errors.firstName = t.personal.firstNameError;
  if (!d.lastName.trim()) errors.lastName = t.personal.lastNameError;
  const doc = docError(d.docType, d.docNumber, t);
  if (doc) errors.docNumber = doc;
  if (!d.email.trim()) errors.email = t.personal.emailError;
  else if (!validateEmail(d.email.trim())) errors.email = t.personal.emailInvalid;
  const ph = phoneError(d.phoneCode, d.phone, t);
  if (ph.code) errors.phoneCode = ph.code;
  if (ph.phone) errors.phone = ph.phone;

  const first = ORDER.find((k) => errors[k]);
  if (first) {
    nextTick(() => document.getElementById(`${props.uid}-${first}`)?.focus());
    return false;
  }
  return true;
}

function submit() {
  if (props.loading) return;
  if (validate()) emit("next");
}

function invalid(k: Key) {
  return errors[k] ? "true" : undefined;
}
function described(k: Key) {
  return errors[k] ? `${props.uid}-${k}-err` : undefined;
}
</script>

<template>
  <form class="hc-personal" novalidate @submit.prevent="submit">
    <h2 class="hc-sr">{{ t.personal.heading }}</h2>
    <slot name="summary" />

    <div class="hc-row">
      <div class="hc-field">
        <label class="hc-label" :for="`${uid}-firstName`">{{ t.personal.firstName }}</label>
        <input
          :id="`${uid}-firstName`"
          class="hc-input"
          type="text"
          autocomplete="given-name"
          :placeholder="t.personal.firstNamePlaceholder"
          :value="modelValue.firstName"
          :disabled="loading"
          :aria-invalid="invalid('firstName')"
          :aria-describedby="described('firstName')"
          @input="set('firstName', ($event.target as HTMLInputElement).value)"
        />
        <p v-if="errors.firstName" :id="`${uid}-firstName-err`" class="hc-error">{{ errors.firstName }}</p>
      </div>
      <div class="hc-field">
        <label class="hc-label" :for="`${uid}-lastName`">{{ t.personal.lastName }}</label>
        <input
          :id="`${uid}-lastName`"
          class="hc-input"
          type="text"
          autocomplete="family-name"
          :placeholder="t.personal.lastNamePlaceholder"
          :value="modelValue.lastName"
          :disabled="loading"
          :aria-invalid="invalid('lastName')"
          :aria-describedby="described('lastName')"
          @input="set('lastName', ($event.target as HTMLInputElement).value)"
        />
        <p v-if="errors.lastName" :id="`${uid}-lastName-err`" class="hc-error">{{ errors.lastName }}</p>
      </div>
    </div>

    <div class="hc-row hc-row--narrow-first">
      <div class="hc-field">
        <label class="hc-label" :for="`${uid}-docType`">{{ t.personal.docType }}</label>
        <div class="hc-select">
          <select
            :id="`${uid}-docType`"
            class="hc-input"
            :value="modelValue.docType"
            :disabled="loading"
            @change="set('docType', ($event.target as HTMLSelectElement).value as HcDocumentType)"
          >
            <option v-for="dt in HC_DOCUMENT_TYPES" :key="dt" :value="dt">{{ t.docTypes[dt] }}</option>
          </select>
        </div>
      </div>
      <div class="hc-field">
        <label class="hc-label" :for="`${uid}-docNumber`">{{ t.personal.docNumber }}</label>
        <input
          :id="`${uid}-docNumber`"
          class="hc-input"
          type="text"
          :inputmode="modelValue.docType === 'Pasaporte' ? 'text' : 'numeric'"
          autocomplete="off"
          :placeholder="t.personal.docPlaceholder[modelValue.docType === 'DNI' ? 'DNI' : modelValue.docType === 'Pasaporte' ? 'Pasaporte' : 'other']"
          maxlength="13"
          :value="modelValue.docNumber"
          :disabled="loading"
          :aria-invalid="invalid('docNumber')"
          :aria-describedby="described('docNumber')"
          @input="set('docNumber', ($event.target as HTMLInputElement).value)"
        />
        <p v-if="errors.docNumber" :id="`${uid}-docNumber-err`" class="hc-error">{{ errors.docNumber }}</p>
      </div>
    </div>

    <div class="hc-field">
      <label class="hc-label" :for="`${uid}-email`">{{ t.personal.email }}</label>
      <input
        :id="`${uid}-email`"
        class="hc-input"
        type="email"
        autocomplete="email"
        :placeholder="t.personal.emailPlaceholder"
        :value="modelValue.email"
        :disabled="loading"
        :aria-invalid="invalid('email')"
        :aria-describedby="described('email')"
        @input="set('email', ($event.target as HTMLInputElement).value)"
      />
      <p v-if="errors.email" :id="`${uid}-email-err`" class="hc-error">{{ errors.email }}</p>
    </div>

    <div class="hc-row hc-row--phone">
      <div class="hc-field">
        <label class="hc-label" :for="`${uid}-phoneCode`">{{ t.personal.phoneCode }}</label>
        <input
          :id="`${uid}-phoneCode`"
          class="hc-input"
          type="text"
          inputmode="tel"
          autocomplete="tel-country-code"
          placeholder="+54"
          maxlength="5"
          :value="modelValue.phoneCode"
          :disabled="loading"
          :aria-invalid="invalid('phoneCode')"
          :aria-describedby="described('phoneCode')"
          @input="set('phoneCode', ($event.target as HTMLInputElement).value)"
        />
        <p v-if="errors.phoneCode" :id="`${uid}-phoneCode-err`" class="hc-error">{{ errors.phoneCode }}</p>
      </div>
      <div class="hc-field">
        <label class="hc-label" :for="`${uid}-phone`">{{ t.personal.phone }}</label>
        <input
          :id="`${uid}-phone`"
          class="hc-input"
          type="tel"
          inputmode="tel"
          autocomplete="tel-national"
          :placeholder="t.personal.phonePlaceholder"
          :value="modelValue.phone"
          :disabled="loading"
          :aria-invalid="invalid('phone')"
          :aria-describedby="described('phone')"
          @input="set('phone', ($event.target as HTMLInputElement).value)"
        />
        <p v-if="errors.phone" :id="`${uid}-phone-err`" class="hc-error">{{ errors.phone }}</p>
      </div>
    </div>

    <p v-if="serverError" class="hc-alert" role="alert">{{ serverError }}</p>

    <div class="hc-actions">
      <HcButton variant="outline" :disabled="loading" @click="emit('back')">{{ t.personal.back }}</HcButton>
      <HcButton type="submit" :loading="loading">{{ t.personal.next }}</HcButton>
    </div>
  </form>
</template>

<style scoped>
.hc-personal {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.hc-row--phone {
  grid-template-columns: 6rem 1fr;
}
@media (max-width: 340px) {
  .hc-row--phone {
    grid-template-columns: 5rem 1fr;
  }
}
</style>
