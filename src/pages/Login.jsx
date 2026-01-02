import { useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/Common/ErrorMessage';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import './Login.css';
//use otp as 123456 as we are not sending a real otp we dont have backend ready rightnow we are using dummy otp
const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [step, setStep] = useState('phone'); 
  const [dialCode, setDialCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const otpRefs = useRef([]);


  const handlePhoneSubmit = useCallback(async (e) => {
    e.preventDefault();
    setError('');
    
    if (!phone || phone.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }

    setLoading(true);
    try {
      await authAPI.register(phone, dialCode);
      setStep('otp');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [phone, dialCode]);

  const handleOtpChange = (index, value) => {
    
    if (value && !/^\d$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };


  const handleOTPSubmit = useCallback(async (e) => {
    e.preventDefault();
    setError('');
    
    const otpString = otp.join('');
    if (!otpString || otpString.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setLoading(true);
    try {
      const response = await authAPI.login(phone, otpString, dialCode);
      const token = response.data?.token;
      
      if (token) {
        login(token);
        navigate('/restaurants');
      } else {
        setError('Invalid response from server');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [otp, phone, dialCode, login, navigate]);

  const handleBackToPhone = () => {
    setStep('phone');
    setOtp(['', '', '', '', '', '']);
    setError('');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {step === 'otp' && (
          <button onClick={handleBackToPhone} className="back-button" type="button">
            &lt;
          </button>
        )}
        
        {step === 'phone' ? (
          <>
            <div className="login-header">
              <h1>Enter Your Mobile Number</h1>
              <p>We will send you the 4 digit verification code</p>
            </div>
            
            {error && <ErrorMessage message={error} />}
            
            <form onSubmit={handlePhoneSubmit} className="login-form">
              <div className="form-group">
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter your phone number"
                  className="input-field"
                  maxLength="10"
                  required
                />
              </div>

              <button type="submit" className="submit-button" disabled={loading}>
                {loading ? <LoadingSpinner /> : 'Send Code'}
              </button>
            </form>
          </>
        ) : (
          <form onSubmit={handleOTPSubmit} className="login-form otp-form">
            <h1 className="otp-title">OTP Verification</h1>
            <p className="otp-description">
              Enter the verification code we just sent on your Mobile Number.
            </p>

            {error && <ErrorMessage message={error} />}

            <div className="otp-inputs">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (otpRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  className="otp-box"
                  autoFocus={index === 0}
                />
              ))}
            </div>

            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? <LoadingSpinner /> : 'Verify'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
