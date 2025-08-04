export type ClientReportPayload = {
  reportedClientId: number;
  reportingProfessionalId: number; // 👈 ajout de ce champ
  reportReasons: number[];
  customReason?: string;
};
