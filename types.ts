export interface StudentData {
  // Personal
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;

  // New Academic Info
  previousSchool: string;
  lastQualification: string;
  qualificationOther: string; // To store custom input if 'Other' is selected
  marksPercentage: string;
  yearOfPassing: string;

  // Documents (storing file names or dummy status for this UI demo)
  photo: File | null;
  aadharCard: File | null;
  transferCertificate: File | null;
  marksheets: File | null;
  casteCertificate: File | null;
  incomeCertificate: File | null;

  // Declaration
  declaration: boolean;
}

export interface FormErrors {
  [key: string]: string;
}
