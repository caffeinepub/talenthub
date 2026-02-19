export function validateEmail(email: string): string {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  return '';
}

export function validateMobileNumber(mobile: string): string {
  // Remove spaces and check for Indian mobile format
  const cleanMobile = mobile.replace(/\s/g, '');
  
  // Accept formats: +91XXXXXXXXXX, 91XXXXXXXXXX, or XXXXXXXXXX (10 digits)
  const mobileRegex = /^(\+91|91)?[6-9]\d{9}$/;
  
  if (!mobileRegex.test(cleanMobile)) {
    return 'Please enter a valid Indian mobile number (10 digits starting with 6-9)';
  }
  return '';
}

export function validatePostalCode(postalCode: string): string {
  const postalRegex = /^\d{6}$/;
  if (!postalRegex.test(postalCode)) {
    return 'Please enter a valid 6-digit postal code';
  }
  return '';
}
