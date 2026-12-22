export type EnquiryFieldErrors = Partial<
  Record<
    | "firstName"
    | "lastName"
    | "email"
    | "phone"
    | "company"
    | "services"
    | "destination"
    | "travelStart"
    | "travelEnd"
    | "travellers"
    | "budgetRange"
    | "message"
    | "consent"
    | "turnstileToken"
    | "form",
    string
  >
>;

export type EnquiryState = {
  status: "idle" | "error" | "success";
  message: string;
  fieldErrors: EnquiryFieldErrors;
  failureStage?: string;
  values: EnquiryFormValues | null;
};

export type EnquiryFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  services: string[];
  destination: string;
  travelStart: string;
  travelEnd: string;
  datesFlexible: boolean;
  travellers: string;
  budgetRange: string;
  message: string;
  consent: boolean;
};

export const initialEnquiryState: EnquiryState = {
  status: "idle",
  message: "",
  fieldErrors: {},
  values: null,
};
