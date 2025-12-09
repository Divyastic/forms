import React, { useState } from 'react';
import { StudentData, FormErrors } from './types';
import { Input } from './components/ui/Input';
import { Select } from './components/ui/Select';
import { TextArea } from './components/ui/TextArea';
import { FileUpload } from './components/ui/FileUpload';
import { RadioGroup } from './components/ui/RadioGroup';

const INITIAL_DATA: StudentData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  gender: '',
  address: '',
  
  previousSchool: '',
  lastQualification: '',
  qualificationOther: '',
  marksPercentage: '',
  yearOfPassing: '',
  
  photo: null,
  aadharCard: null,
  transferCertificate: null,
  marksheets: null,
  casteCertificate: null,
  incomeCertificate: null,
  
  declaration: false
};

function App() {
  const [formData, setFormData] = useState<StudentData>(INITIAL_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Options
  const genderOptions = [
    { value: 'Male', label: 'Male' },
    { value: 'Female', label: 'Female' },
    { value: 'Other', label: 'Other' },
    { value: 'Prefer not to say', label: 'Prefer not to say' },
  ];

  const qualificationOptions = [
    { value: '12th', label: '12th' },
    { value: 'Diploma', label: 'Diploma' },
    { value: "Bachelor's Degree", label: "Bachelor's Degree" },
  ];

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    
    // Personal & Contact
    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.lastName) newErrors.lastName = "Last name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    // Academic
    if (!formData.previousSchool) newErrors.previousSchool = "Previous school name is required";
    if (!formData.lastQualification) newErrors.lastQualification = "Last qualification is required";
    if (formData.lastQualification === 'Other' && !formData.qualificationOther) {
      newErrors.lastQualification = "Please specify your qualification";
    }
    if (!formData.marksPercentage) newErrors.marksPercentage = "Marks percentage is required";
    if (!formData.yearOfPassing) newErrors.yearOfPassing = "Year of passing is required";

    // Documents
    if (!formData.photo) newErrors.photo = "Passport size photo is required";
    if (!formData.aadharCard) newErrors.aadharCard = "Aadhar card is required";
    if (!formData.transferCertificate) newErrors.transferCertificate = "Transfer certificate is required";
    if (!formData.marksheets) newErrors.marksheets = "Marksheets are required";

    // Declaration
    if (!formData.declaration) newErrors.declaration = "You must accept the declaration";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
        const checked = (e.target as HTMLInputElement).checked;
        setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    // Clear error
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleRadioChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[name];
          return newErrors;
        });
      }
  };

  const handleFileChange = (name: string, file: File | null) => {
    setFormData((prev) => ({ ...prev, [name]: file }));
     if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 1500);
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.text-red-500');
        if (firstError) {
            firstError.parentElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setFormData(INITIAL_DATA);
    setErrors({});
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border-t-4 border-green-500">
          <div className="mb-4 text-green-500">
             <i className="fa-solid fa-circle-check text-6xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Registration Successful!</h2>
          <p className="text-gray-600 mb-6">
            Thank you. Your application has been submitted successfully.
          </p>
          <button 
            onClick={handleReset}
            className="w-full bg-brand-600 text-white py-3 rounded-lg font-medium hover:bg-brand-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Submit Another Response
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-4">
        
        {/* Header Card */}
        <div className="bg-white rounded-xl shadow-sm border-t-8 border-brand-600 overflow-hidden">
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Enrollment Form</h1>
            <p className="text-gray-600 text-sm leading-relaxed">
              Please complete the form below with your previous academic details and upload the required documents.
            </p>
            <div className="mt-4 flex items-center text-xs text-gray-500 gap-4 border-t pt-4">
               <span className="flex items-center gap-1 text-red-500 font-medium">* Required fields</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Section 1: Personal Information */}
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100">
            <div className="bg-brand-600 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full inline-block mb-4 w-fit">
              Step 1
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="First Name"
                name="firstName"
                placeholder="John"
                value={formData.firstName}
                onChange={handleChange}
                error={errors.firstName}
                required
              />
              <Input
                label="Last Name"
                name="lastName"
                placeholder="Doe"
                value={formData.lastName}
                onChange={handleChange}
                error={errors.lastName}
                required
              />
              <Input
                label="Date of Birth"
                name="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={handleChange}
                error={errors.dateOfBirth}
              />
              <Select
                label="Gender"
                name="gender"
                options={genderOptions}
                value={formData.gender}
                onChange={handleChange}
                error={errors.gender}
              />
            </div>
          </div>

          {/* Section 2: Contact Details */}
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100">
            <div className="bg-brand-600 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full inline-block mb-4 w-fit">
              Step 2
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Contact Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Email Address"
                name="email"
                type="email"
                placeholder="student@example.com"
                icon="fa-envelope"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                required
              />
              <Input
                label="Phone Number"
                name="phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                icon="fa-phone"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
              />
              <div className="md:col-span-2">
                <TextArea
                  label="Current Address"
                  name="address"
                  placeholder="Street address, City, State, Zip Code"
                  rows={2}
                  value={formData.address}
                  onChange={handleChange}
                  error={errors.address}
                />
              </div>
            </div>
          </div>

          {/* Section 3: Academic Information (New) */}
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100">
            <div className="bg-brand-600 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full inline-block mb-4 w-fit">
              Step 3
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Academic Information
            </h2>
            <div className="space-y-6">
              <Input
                label="Name of Previous School/College"
                name="previousSchool"
                placeholder="Enter your previous institution name"
                value={formData.previousSchool}
                onChange={handleChange}
                error={errors.previousSchool}
                required
              />
              
              <RadioGroup
                label="Last Qualification"
                name="lastQualification"
                options={qualificationOptions}
                value={formData.lastQualification}
                onChange={handleRadioChange}
                onOtherChange={handleRadioChange}
                otherValue={formData.qualificationOther}
                error={errors.lastQualification}
                required
                hasOther
              />

              <Input
                label="Marks Obtained in Last Qualified Exam (%)"
                name="marksPercentage"
                placeholder="Enter percentage or 'N/A' if awaiting results"
                value={formData.marksPercentage}
                onChange={handleChange}
                error={errors.marksPercentage}
                required
              />

              <Input
                label="Year of Passing Last Qualification"
                name="yearOfPassing"
                placeholder="YYYY"
                type="number"
                value={formData.yearOfPassing}
                onChange={handleChange}
                error={errors.yearOfPassing}
                required
              />
            </div>
          </div>

          {/* Section 4: Document Upload (New) */}
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100">
            <div className="bg-brand-600 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full inline-block mb-4 w-fit">
              Step 4
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Upload Documents
            </h2>
            <div className="grid grid-cols-1 gap-6">
              <FileUpload 
                label="Upload Recent Passport Size Photograph"
                name="photo"
                accept="image/jpeg, image/png"
                helperText="Max 2MB, JPEG/PNG"
                file={formData.photo}
                onChange={handleFileChange}
                required
                error={errors.photo}
              />
              
              <FileUpload 
                label="Upload Aadhar Card"
                name="aadharCard"
                accept="application/pdf, image/jpeg"
                helperText="Front and Back side, single PDF or JPEG. Max 10MB."
                file={formData.aadharCard}
                onChange={handleFileChange}
                required
                error={errors.aadharCard}
              />

              <FileUpload 
                label="Upload Transfer Certificate (TC/Migration Certificate)"
                name="transferCertificate"
                accept="application/pdf, image/jpeg"
                helperText="Max 10MB."
                file={formData.transferCertificate}
                onChange={handleFileChange}
                required
                error={errors.transferCertificate}
              />

              <FileUpload 
                label="Upload Marksheet(s) of Last Qualification"
                name="marksheets"
                accept="application/pdf, image/jpeg"
                helperText="Max 10MB."
                file={formData.marksheets}
                onChange={handleFileChange}
                required
                error={errors.marksheets}
              />

              <FileUpload 
                label="Upload Caste Certificate (if applicable, PDF)"
                name="casteCertificate"
                accept="application/pdf"
                helperText="Max 10MB."
                file={formData.casteCertificate}
                onChange={handleFileChange}
              />

              <FileUpload 
                label="Upload Income Certificate (if applicable, PDF)"
                name="incomeCertificate"
                accept="application/pdf"
                helperText="Max 10MB."
                file={formData.incomeCertificate}
                onChange={handleFileChange}
              />
            </div>
          </div>

          {/* Declaration Section */}
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100">
             <label className="flex items-start gap-3 cursor-pointer">
                <div className="relative flex items-center mt-1">
                  <input
                    type="checkbox"
                    name="declaration"
                    checked={formData.declaration}
                    onChange={handleChange}
                    className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-gray-300 checked:border-brand-600 checked:bg-brand-600 transition-all"
                  />
                  <i className="fa-solid fa-check text-white absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xs opacity-0 peer-checked:opacity-100 pointer-events-none"></i>
                </div>
                <div className="text-sm text-gray-700 leading-relaxed select-none">
                  I hereby declare that the information provided above is true and correct to the best of my knowledge and belief. I understand that any false information may lead to rejection of my application.
                  {errors.declaration && <p className="text-red-500 font-medium mt-1">{errors.declaration}</p>}
                </div>
             </label>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-between py-4">
            <button
              type="button"
              onClick={handleReset}
              className="text-brand-600 font-medium text-sm hover:text-brand-800 px-4 py-2 hover:bg-brand-50 rounded-lg transition-colors"
            >
              Clear form
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`
                bg-brand-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg transition-all
                hover:bg-brand-700 hover:shadow-xl active:scale-95
                ${isSubmitting ? 'opacity-75 cursor-wait' : ''}
              `}
            >
              {isSubmitting ? (
                <span><i className="fa fa-circle-notch fa-spin mr-2"></i>Submitting...</span>
              ) : (
                'Submit Application'
              )}
            </button>
          </div>

        </form>

        <footer className="text-center mt-8 pb-8 text-xs text-gray-400">
           &copy; {new Date().getFullYear()} University Student Management System.
        </footer>

      </div>
    </div>
  );
}

export default App;