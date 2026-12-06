import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { ContactMethod, ErrorKey, PropertyType, RentalStatus } from '../i18n/nl';

// Form state lives only in React memory. Nothing is persisted or transmitted.

export type InquiryValues = {
  type: PropertyType | '';
  location: string;
  rental: RentalStatus;
  units: string;
  name: string;
  email: string;
  phone: string;
  contact: ContactMethod;
  message: string;
  consent: boolean;
};

export type FieldName = keyof InquiryValues;
export type Errors = Partial<Record<FieldName, ErrorKey>>;

export const EMPTY: InquiryValues = {
  type: '',
  location: '',
  rental: '',
  units: '',
  name: '',
  email: '',
  phone: '',
  contact: 'email',
  message: '',
  consent: false,
};

export const STEP1_FIELDS: FieldName[] = ['type', 'location', 'rental', 'units'];
export const STEP2_FIELDS: FieldName[] = ['name', 'email', 'phone', 'contact', 'message', 'consent'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateStep(step: 1 | 2, v: InquiryValues): Errors {
  const e: Errors = {};
  if (step === 1) {
    if (!v.type) e.type = 'typeRequired';
    if (!v.location.trim()) e.location = 'locationRequired';
    if (v.units.trim() && !/^[1-9]\d{0,3}$/.test(v.units.trim())) e.units = 'unitsInvalid';
  } else {
    if (!v.name.trim()) e.name = 'nameRequired';
    if (!v.email.trim()) e.email = 'emailRequired';
    else if (!EMAIL_RE.test(v.email.trim())) e.email = 'emailInvalid';
    if (!v.consent) e.consent = 'consentRequired';
  }
  return e;
}

type Ctx = {
  values: InquiryValues;
  step: 1 | 2;
  errors: Errors;
  submitted: boolean;
  /** Bumped when another section asks the form to focus the type selector. */
  typeFocusRequest: number;
  setValue: <K extends FieldName>(k: K, v: InquiryValues[K]) => void;
  setStep: (s: 1 | 2) => void;
  setErrors: (e: Errors) => void;
  setSubmitted: (b: boolean) => void;
  fill: (data: Partial<InquiryValues>) => void;
  reset: () => void;
  chooseType: (t: PropertyType) => void;
};

const InquiryContext = createContext<Ctx | null>(null);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [values, setValues] = useState<InquiryValues>(EMPTY);
  const [step, setStep] = useState<1 | 2>(1);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [typeFocusRequest, setTypeFocusRequest] = useState(0);

  const setValue = useCallback(<K extends FieldName>(k: K, v: InquiryValues[K]) => {
    setValues((prev) => ({ ...prev, [k]: v }));
    // Clear the error for a field as soon as the user corrects it.
    setErrors((prev) => {
      if (!prev[k]) return prev;
      const next = { ...prev };
      delete next[k];
      return next;
    });
  }, []);

  const fill = useCallback((data: Partial<InquiryValues>) => {
    setValues((prev) => ({ ...prev, ...data }));
    setErrors({});
  }, []);

  const reset = useCallback(() => {
    setValues(EMPTY);
    setErrors({});
    setStep(1);
    setSubmitted(false);
  }, []);

  const chooseType = useCallback((t: PropertyType) => {
    setValues((prev) => ({ ...prev, type: t }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.type;
      return next;
    });
    setSubmitted(false);
    setStep(1);
    setTypeFocusRequest((n) => n + 1);
  }, []);

  const value = useMemo(
    () => ({ values, step, errors, submitted, typeFocusRequest, setValue, setStep, setErrors, setSubmitted, fill, reset, chooseType }),
    [values, step, errors, submitted, typeFocusRequest, setValue, fill, reset, chooseType],
  );
  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>;
}

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error('useInquiry must be used inside InquiryProvider');
  return ctx;
}
