import React, { useState, useEffect } from 'react';
import Stepper from './components/Stepper';
import Step1Basic from './components/steps/Step1Basic';
import Step2Contact from './components/steps/Step2Contact';
import Step3Address from './components/steps/Step3Address';
import Step4ISO from './components/steps/Step4ISO';
import Step5Account from './components/steps/Step5Account';
import Login from './components/Login';
import CompanyDetails from './components/CompanyDetails';

const App = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [view, setView] = useState('onboarding'); // 'onboarding' | 'login' | 'details'
  const [companyDetails, setCompanyDetails] = useState(null);
  const [formData, setFormData] = useState({
    // Step 1
    name: '', type: '', industry: '', website: '', companyEmail: '',
    // Step 2
    contactPerson_fullName: '', contactPerson_designation: '', contactPerson_mobile: '', contactPerson_email: '', contactPerson_alternatePhone: '',
    // Step 3
    address_line1: '', address_city: '', address_state: '', address_pincode: '', address_country: 'India',
    legal_gst: '', legal_pan: '', legal_cin: '',
    // Step 4
    iso_isCertified: false, iso_standardType: '', iso_certNumber: '', iso_issuingBody: '', iso_issueDate: '', iso_expiryDate: '', iso_certFileUrl: '',
    iso_applyingForIso: null, iso_interestedIsoTypes: [],
    // Step 5
    register_email: '', register_password: '', register_confirmPassword: '', register_acceptTerms: false,
    login_email: '', login_password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const steps = [
    'Basic Details',
    'Contact Person',
    'Address & Legal',
    'ISO Details',
    'Account Setup'
  ];

  // Load state from local storage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('onboardingFormData');
    const savedStep = localStorage.getItem('onboardingCurrentStep');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
    if (savedStep) {
      setCurrentStep(parseInt(savedStep));
    }
  }, []);

  // Save state to local storage on change
  useEffect(() => {
    localStorage.setItem('onboardingFormData', JSON.stringify(formData));
    localStorage.setItem('onboardingCurrentStep', currentStep.toString());
  }, [formData, currentStep]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    setCurrentStep(prev => prev + 1);
    window.scrollTo(0, 0);
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
    window.scrollTo(0, 0);
  };

  const handleFinalSubmit = async (mode) => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      if (mode === 'register') {
        if (!formData.register_email || !formData.register_password) {
          throw new Error('Please fill in all required fields (Email & Password)');
        }
        if (formData.register_password !== formData.register_confirmPassword) {
          throw new Error('Passwords do not match');
        }
        if (!formData.register_acceptTerms) {
          throw new Error('You must accept the terms including conditions');
        }

        const payload = {
          user: {
            email: formData.register_email,
            password: formData.register_password
          },
          company: {
            name: formData.name,
            type: formData.type,
            industry: formData.industry,
            website: formData.website,
            email: formData.companyEmail,
            contactPerson: {
              fullName: formData.contactPerson_fullName,
              designation: formData.contactPerson_designation,
              mobile: formData.contactPerson_mobile,
              email: formData.contactPerson_email,
              alternatePhone: formData.contactPerson_alternatePhone
            },
            address: {
              line1: formData.address_line1,
              city: formData.address_city,
              state: formData.address_state,
              pincode: formData.address_pincode,
              country: formData.address_country
            },
            legal: {
              gst: formData.legal_gst,
              pan: formData.legal_pan,
              cin: formData.legal_cin
            },
            iso: {
              isCertified: formData.iso_isCertified === 'true' || formData.iso_isCertified === true,
              // If Certified
              standardType: formData.iso_standardType,
              certNumber: formData.iso_certNumber,
              issuingBody: formData.iso_issuingBody,
              issueDate: formData.iso_issueDate,
              expiryDate: formData.iso_expiryDate,
              certFileUrl: formData.iso_certFileUrl,
              // If Not Certified
              applyingForIso: formData.iso_applyingForIso,
              interestedIsoTypes: formData.iso_interestedIsoTypes
            }
          }
        };

        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        let data;
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.indexOf("application/json") !== -1) {
          data = await response.json();
        } else {
          const text = await response.text();
          throw new Error(`Server connection failed. Is MongoDB running? (Status: ${response.status})`);
        }

        if (!response.ok) throw new Error(data.message || 'Registration failed');

        setSuccess('Registration Successful! Please login to continue.');

        localStorage.removeItem('onboardingFormData');
        localStorage.removeItem('onboardingCurrentStep');

        setTimeout(() => {
          setSuccess(null);
          setView('login');
        }, 2000);

        console.log('Registered:', data);
        return; // Stop execution here so we don't hit the old code below if we can't delete it yet, but better to delete it.

        

        // For this specific task modification, let's just use the data we submitted + response ID
        const displayData = { ...payload.company, _id: data.company?._id || 'new' };
        setCompanyDetails(displayData);
        setView('details');

        localStorage.removeItem('onboardingFormData');
        localStorage.removeItem('onboardingCurrentStep');
        console.log('Registered:', data);

      } else {
        // Login Mode
        const loginResponse = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: formData.login_email, password: formData.login_password })
        });

        let loginData;
        const loginContentType = loginResponse.headers.get("content-type");
        if (loginContentType && loginContentType.indexOf("application/json") !== -1) {
          loginData = await loginResponse.json();
        } else {
          throw new Error(`Server connection failed. Is MongoDB running? (Status: ${loginResponse.status})`);
        }

        if (!loginResponse.ok) throw new Error(loginData.message || 'Login failed');

        // Now update company details for this user
        // Note: In a real app, we might need to check if company exists or create new one. 
        // For this task, we assume we are creating/updating the company linked to this user.

        const companyPayload = {
          name: formData.name,
          type: formData.type,
          industry: formData.industry,
          website: formData.website,
          email: formData.companyEmail,
          contactPerson: {
            fullName: formData.contactPerson_fullName,
            designation: formData.contactPerson_designation,
            mobile: formData.contactPerson_mobile,
            email: formData.contactPerson_email,
            alternatePhone: formData.contactPerson_alternatePhone
          },
          address: {
            line1: formData.address_line1,
            city: formData.address_city,
            state: formData.address_state,
            pincode: formData.address_pincode,
            country: formData.address_country
          },
          legal: {
            gst: formData.legal_gst,
            pan: formData.legal_pan,
            cin: formData.legal_cin
          },
          iso: {
            isCertified: formData.iso_isCertified === 'true' || formData.iso_isCertified === true,
            standardType: formData.iso_standardType,
            certNumber: formData.iso_certNumber,
            issuingBody: formData.iso_issuingBody,
            issueDate: formData.iso_issueDate,
            expiryDate: formData.iso_expiryDate,
            certFileUrl: formData.iso_certFileUrl,
            applyingForIso: formData.iso_applyingForIso,
            interestedIsoTypes: formData.iso_interestedIsoTypes
          }
        };

        const companyResponse = await fetch('/api/company', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${loginData.token}`
          },
          body: JSON.stringify(companyPayload)
        });

        const companyDataRes = await companyResponse.json();
        if (!companyResponse.ok) throw new Error(companyDataRes.message || 'Company update failed');



        setSuccess('Login & Company Link Successful!');

        setCompanyDetails(companyDataRes);
        setView('details');

        localStorage.removeItem('onboardingFormData');
        localStorage.removeItem('onboardingCurrentStep');
        console.log('Linked Company:', companyDataRes);
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Basic data={formData} handleChange={handleChange} nextStep={nextStep} />;
      case 2:
        return <Step2Contact data={formData} handleChange={handleChange} nextStep={nextStep} prevStep={prevStep} />;
      case 3:
        return <Step3Address data={formData} handleChange={handleChange} nextStep={nextStep} prevStep={prevStep} />;
      case 4:
        return <Step4ISO data={formData} handleChange={handleChange} nextStep={nextStep} prevStep={prevStep} />;
      case 5:
        return <Step5Account data={formData} handleChange={handleChange} handleSubmit={handleFinalSubmit} prevStep={prevStep} />;
      default:
        return <Step1Basic data={formData} handleChange={handleChange} nextStep={nextStep} />;
    }
  };

  if (view === 'login') {
    return (
      <Login
        onLoginSuccess={(data) => {
          setCompanyDetails(data.company);
          setView('details');
        }}
      />
    );
  }

  if (view === 'details' && companyDetails) {
    return (
      <CompanyDetails
        data={companyDetails}
        onLogout={() => {
          setView('onboarding');
          setCompanyDetails(null);
          setSuccess(null);
          setCurrentStep(1);
          setFormData({
            // Reset to initial state
            name: '', type: '', industry: '', website: '', companyEmail: '',
            contactPerson_fullName: '', contactPerson_designation: '', contactPerson_mobile: '', contactPerson_email: '', contactPerson_alternatePhone: '',
            address_line1: '', address_city: '', address_state: '', address_pincode: '', address_country: 'India',
            legal_gst: '', legal_pan: '', legal_cin: '',
            iso_isCertified: false, iso_standardType: '', iso_certNumber: '', iso_issuingBody: '', iso_issueDate: '', iso_expiryDate: '', iso_certFileUrl: '',
            iso_applyingForIso: null, iso_interestedIsoTypes: [],
            register_email: '', register_password: '', register_confirmPassword: '', register_acceptTerms: false,
            login_email: '', login_password: ''
          });
        }}
      />
    );
  }

  if (success && view === 'onboarding') {
    // Fallback if view didn't switch for some reason, though logic above should handle it.
    // Or if we want to show the success checkmark briefly before switching?
    // For now, let's just let the state update to 'details' take precedence.
    // If we want a delay, we'd use setTimeout.
    // Let's keep this as a temporary loading state or just remove.
    // efficient way:
    return (
      <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-4">
        <div className="animate-bounce mb-4 text-green-500 text-6xl">✓</div>
        <h2 className="text-2xl font-bold text-gray-800">Loading your dashboard...</h2>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Company Onboarding</h1>
          {view === 'onboarding' && (
            <button
              onClick={() => setView('login')}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Already Registered? Login
            </button>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
            <Stepper currentStep={currentStep} steps={steps} />
          </div>

          <div className="p-6 sm:p-10">
            {error && (
              <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              renderStep()
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
