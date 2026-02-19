import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useSubmitApplication } from '../hooks/useQueries';
import { SuccessAnimation } from './SuccessAnimation';
import { validateEmail, validateMobileNumber, validatePostalCode } from '../utils/validation';
import { EDUCATION_OPTIONS, INDUSTRY_OPTIONS, JOB_ROLE_OPTIONS, INDIAN_CITIES, INDIAN_STATES } from '../constants/indianData';
import { Upload, FileText, X } from 'lucide-react';

export function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    education: '',
    industry: '',
    jobRole: '',
    experienceYears: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const { mutate: submitApplication, isPending } = useSubmitApplication();

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleBlur = (field: string) => {
    const value = formData[field as keyof typeof formData];
    let error = '';

    if (field === 'email' && value) {
      error = validateEmail(value);
    } else if (field === 'mobile' && value) {
      error = validateMobileNumber(value);
    } else if (field === 'postalCode' && value) {
      error = validatePostalCode(value);
    }

    if (error) {
      setErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileError('');

    if (!file) return;

    // Validate file type
    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      setFileError('Please upload a PDF or Word document (.pdf, .doc, .docx)');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setFileError('File size must be less than 5MB');
      return;
    }

    setSelectedFile(file);
  };

  const removeFile = () => {
    setSelectedFile(null);
    setFileError('');
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else {
      const emailError = validateEmail(formData.email);
      if (emailError) newErrors.email = emailError;
    }
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else {
      const mobileError = validateMobileNumber(formData.mobile);
      if (mobileError) newErrors.mobile = mobileError;
    }
    if (!formData.education) newErrors.education = 'Education qualification is required';
    if (!formData.industry) newErrors.industry = 'Industry is required';
    if (!formData.jobRole) newErrors.jobRole = 'Job role is required';
    if (!formData.experienceYears.trim()) {
      newErrors.experienceYears = 'Years of experience is required';
    } else if (isNaN(Number(formData.experienceYears)) || Number(formData.experienceYears) < 0) {
      newErrors.experienceYears = 'Please enter a valid number';
    }
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.state) newErrors.state = 'State is required';
    if (!formData.postalCode.trim()) {
      newErrors.postalCode = 'Postal code is required';
    } else {
      const postalError = validatePostalCode(formData.postalCode);
      if (postalError) newErrors.postalCode = postalError;
    }
    if (!selectedFile) newErrors.file = 'Resume/CV is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (!selectedFile) return;

    // Convert file to Uint8Array
    const arrayBuffer = await selectedFile.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);

    submitApplication(
      {
        ...formData,
        experienceYears: BigInt(formData.experienceYears),
        resume: {
          filename: selectedFile.name,
          content: uint8Array,
          size: BigInt(selectedFile.size),
          mimeType: selectedFile.type,
        },
      },
      {
        onSuccess: () => {
          setShowSuccess(true);
          // Reset form
          setFormData({
            name: '',
            email: '',
            mobile: '',
            education: '',
            industry: '',
            jobRole: '',
            experienceYears: '',
            address: '',
            city: '',
            state: '',
            postalCode: '',
          });
          setSelectedFile(null);
          setErrors({});

          // Hide success message after 5 seconds
          setTimeout(() => {
            setShowSuccess(false);
          }, 5000);
        },
      }
    );
  };

  if (showSuccess) {
    return <SuccessAnimation />;
  }

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">Start Your Journey</h2>
            <p className="font-body text-muted-foreground text-lg">
              Fill in your details and let us help you find your dream job
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-0 bg-white dark:bg-card rounded-3xl shadow-2xl overflow-hidden">
            {/* Left Panel - Dark */}
            <div className="lg:col-span-4 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-950 dark:to-gray-900 p-8 lg:p-10 text-white">
              <h3 className="font-heading text-2xl lg:text-3xl font-bold mb-6">Join TalentHub</h3>
              <p className="font-body text-white/80 mb-8 leading-relaxed">
                Register with us and get access to exclusive job opportunities from India's top companies.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-electric-blue/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-electric-blue font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Complete Your Profile</h4>
                    <p className="text-sm text-white/70">Fill in your details and upload your resume</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-electric-blue/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-electric-blue font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Get Matched</h4>
                    <p className="text-sm text-white/70">Our team will match you with suitable opportunities</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-electric-blue/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-electric-blue font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Start Your Career</h4>
                    <p className="text-sm text-white/70">Land your dream job with our support</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Panel - Form */}
            <div className="lg:col-span-8 p-8 lg:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <Label htmlFor="name" className="font-body">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-1.5"
                  />
                  {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
                </div>

                {/* Email & Mobile */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email" className="font-body">
                      Email Address <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      placeholder="your.email@example.com"
                      className="mt-1.5"
                    />
                    {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <Label htmlFor="mobile" className="font-body">
                      Mobile Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="mobile"
                      value={formData.mobile}
                      onChange={(e) => handleInputChange('mobile', e.target.value)}
                      onBlur={() => handleBlur('mobile')}
                      placeholder="+91 98765 43210"
                      className="mt-1.5"
                    />
                    {errors.mobile && <p className="text-sm text-destructive mt-1">{errors.mobile}</p>}
                  </div>
                </div>

                {/* Education & Industry */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="education" className="font-body">
                      Education Qualification <span className="text-destructive">*</span>
                    </Label>
                    <Select value={formData.education} onValueChange={(value) => handleInputChange('education', value)}>
                      <SelectTrigger className="mt-1.5">
                        <SelectValue placeholder="Select qualification" />
                      </SelectTrigger>
                      <SelectContent>
                        {EDUCATION_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.education && <p className="text-sm text-destructive mt-1">{errors.education}</p>}
                  </div>

                  <div>
                    <Label htmlFor="industry" className="font-body">
                      Industry <span className="text-destructive">*</span>
                    </Label>
                    <Select value={formData.industry} onValueChange={(value) => handleInputChange('industry', value)}>
                      <SelectTrigger className="mt-1.5">
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        {INDUSTRY_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.industry && <p className="text-sm text-destructive mt-1">{errors.industry}</p>}
                  </div>
                </div>

                {/* Job Role & Experience */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="jobRole" className="font-body">
                      Current Job Role/Title <span className="text-destructive">*</span>
                    </Label>
                    <Select value={formData.jobRole} onValueChange={(value) => handleInputChange('jobRole', value)}>
                      <SelectTrigger className="mt-1.5">
                        <SelectValue placeholder="Select job role" />
                      </SelectTrigger>
                      <SelectContent>
                        {JOB_ROLE_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.jobRole && <p className="text-sm text-destructive mt-1">{errors.jobRole}</p>}
                  </div>

                  <div>
                    <Label htmlFor="experienceYears" className="font-body">
                      Years of Experience <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="experienceYears"
                      type="number"
                      min="0"
                      value={formData.experienceYears}
                      onChange={(e) => handleInputChange('experienceYears', e.target.value)}
                      placeholder="0"
                      className="mt-1.5"
                    />
                    {errors.experienceYears && <p className="text-sm text-destructive mt-1">{errors.experienceYears}</p>}
                  </div>
                </div>

                {/* Address */}
                <div>
                  <Label htmlFor="address" className="font-body">
                    Address <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Flat/House No, Street Name"
                    className="mt-1.5 min-h-[80px]"
                  />
                  {errors.address && <p className="text-sm text-destructive mt-1">{errors.address}</p>}
                </div>

                {/* City & State */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="city" className="font-body">
                      City <span className="text-destructive">*</span>
                    </Label>
                    <Select value={formData.city} onValueChange={(value) => handleInputChange('city', value)}>
                      <SelectTrigger className="mt-1.5">
                        <SelectValue placeholder="Mumbai" />
                      </SelectTrigger>
                      <SelectContent>
                        {INDIAN_CITIES.map((city) => (
                          <SelectItem key={city} value={city}>
                            {city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.city && <p className="text-sm text-destructive mt-1">{errors.city}</p>}
                  </div>

                  <div>
                    <Label htmlFor="state" className="font-body">
                      State <span className="text-destructive">*</span>
                    </Label>
                    <Select value={formData.state} onValueChange={(value) => handleInputChange('state', value)}>
                      <SelectTrigger className="mt-1.5">
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        {INDIAN_STATES.map((state) => (
                          <SelectItem key={state} value={state}>
                            {state}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.state && <p className="text-sm text-destructive mt-1">{errors.state}</p>}
                  </div>
                </div>

                {/* Postal Code */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="postalCode" className="font-body">
                      Postal Code <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="postalCode"
                      value={formData.postalCode}
                      onChange={(e) => handleInputChange('postalCode', e.target.value)}
                      onBlur={() => handleBlur('postalCode')}
                      placeholder="400001"
                      maxLength={6}
                      className="mt-1.5"
                    />
                    {errors.postalCode && <p className="text-sm text-destructive mt-1">{errors.postalCode}</p>}
                  </div>
                </div>

                {/* Resume Upload */}
                <div>
                  <Label htmlFor="resume" className="font-body">
                    Resume/CV <span className="text-destructive">*</span>
                  </Label>
                  <div className="mt-1.5">
                    {!selectedFile ? (
                      <label
                        htmlFor="resume"
                        className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-input rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                          <p className="mb-1 text-sm text-muted-foreground">
                            <span className="font-semibold">Click to upload</span> or drag and drop
                          </p>
                          <p className="text-xs text-muted-foreground">PDF or Word document (Max 5MB)</p>
                        </div>
                        <input
                          id="resume"
                          type="file"
                          className="hidden"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                        />
                      </label>
                    ) : (
                      <div className="flex items-center justify-between p-4 border border-input rounded-lg bg-muted/30">
                        <div className="flex items-center gap-3">
                          <FileText className="w-8 h-8 text-electric-blue" />
                          <div>
                            <p className="text-sm font-medium">{selectedFile.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                        <Button type="button" variant="ghost" size="icon" onClick={removeFile}>
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                  {fileError && <p className="text-sm text-destructive mt-1">{fileError}</p>}
                  {errors.file && <p className="text-sm text-destructive mt-1">{errors.file}</p>}
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <Button
                    type="submit"
                    disabled={isPending}
                    className="w-full bg-electric-blue hover:bg-electric-blue/90 text-white font-semibold py-6 text-lg"
                  >
                    {isPending ? 'Submitting...' : 'Submit Application'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
