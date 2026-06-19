import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Share2, MessageSquare, AlertCircle } from 'lucide-react';
import { TwitterIcon } from './SocialIcons';
import type { AppEvent } from '../types';
import { useApp } from '../context/AppContext';

interface RegistrationModalProps {
  event: AppEvent;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({ event, isOpen, onClose, onSuccess }) => {
  const { registerForEvent, user } = useApp();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [customAnswers, setCustomAnswers] = useState<Record<string, string>>({});
  const [otpCode, setOtpCode] = useState(['', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes timer
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');

  useEffect(() => {
    if (user && step === 1) {
      setName(user.name);
      setEmail(user.email);
      setPhone(user.phone || '');
    }
  }, [user, step]);

  // Urgency Timer
  useEffect(() => {
    if (!isOpen || step >= 5) return;
    const timerId = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerId);
  }, [isOpen, step]);

  if (!isOpen) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      // Basic validation
      if (!name || !email || !phone) return;
      if (event.customQuestions.length > 0) {
        setStep(2);
      } else {
        setStep(3); // Go to OTP
      }
    } else if (step === 2) {
      // Validation for custom questions
      let allAnswered = true;
      event.customQuestions.forEach((q) => {
        if (!customAnswers[q]) allAnswered = false;
      });
      if (!allAnswered) {
        alert('Please answer all questions before proceeding.');
        return;
      }
      setStep(3);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otpCode];
    newOtp[index] = value.slice(-1);
    setOtpCode(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerifyOtp = () => {
    const joinedOtp = otpCode.join('');
    if (joinedOtp === '1234' || joinedOtp.length === 4) {
      setOtpError('');
      setStep(4); // Go to payment
    } else {
      setOtpError('Invalid code. Please enter 1234 or fill all numbers.');
    }
  };

  const handleTriggerPayment = (success: boolean) => {
    setPaymentStatus('processing');
    setTimeout(() => {
      if (success) {
        setPaymentStatus('success');
        registerForEvent(event.id, customAnswers, 'paid');
        setTimeout(() => {
          setStep(5); // Show referral/success screen
        }, 1500);
      } else {
        setPaymentStatus('failed');
      }
    }, 2000);
  };

  const shareText = `Just registered for the "${event.title}" on proto-2! Join me here:`;
  const shareUrl = window.location.href;

  return (
    <div className="modal-overlay">
      <div className="split-modal">
        {/* Left Column (45% Width) */}
        <div className="modal-left">
          <div className="modal-left-pattern"></div>
          <div className="modal-left-content">
            {/* Header info */}
            <div>
              <span style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-cyan)' }}>
                {event.type} Registration
              </span>
              <h2 className="serif-title" style={{ fontSize: '28px', color: '#FFF', marginTop: '12px', lineHeight: '1.3' }}>
                Join industry leaders from top global networks
              </h2>
            </div>

            {/* Logo grid mockups */}
            <div>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginBottom: '12px' }}>
                Connect with professionals from:
              </p>
              <div className="modal-logo-grid">
                {['OpenAI', 'Google', 'Meta', 'Microsoft', 'NVIDIA', 'Stripe', 'Figma', 'GitHub', 'CRED'].map((company, idx) => (
                  <div key={idx} className="modal-logo-item">
                    {company}
                  </div>
                ))}
              </div>
            </div>

            {/* Urgency countdown indicator */}
            {step < 5 && (
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.2)',
                borderRadius: '9999px',
                padding: '8px 16px',
                fontSize: '12px',
                fontWeight: '600',
                color: '#F59E0B',
                width: 'max-content'
              }}>
                <span>Complete registration in {formatTime(timeLeft)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (55% Width) */}
        <div className="modal-right">
          <button onClick={onClose} className="modal-close-btn">
            <X size={18} />
          </button>

          {/* Step 1: Basic Info */}
          {step === 1 && (
            <form onSubmit={handleNextStep}>
              <h3 className="serif-title" style={{ fontSize: '24px', marginBottom: '8px' }}>Your details</h3>
              <p style={{ fontSize: '14px', color: 'var(--white-card-secondary)', marginBottom: '32px' }}>
                Provide your basic contact information.
              </p>

              <div className="underline-input-group">
                <label className="underline-label">Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="underline-input"
                />
              </div>

              <div className="underline-input-group">
                <label className="underline-label">Email</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="underline-input"
                />
              </div>

              <div className="underline-input-group">
                <label className="underline-label">Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="underline-input"
                />
              </div>

              <button type="submit" className="sidebar-btn-outline" style={{ marginTop: '20px', background: '#0077FF', border: 'none' }}>
                Continue →
              </button>
            </form>
          )}

          {/* Step 2: Custom Admin Questions */}
          {step === 2 && (
            <form onSubmit={handleNextStep}>
              <h3 className="serif-title" style={{ fontSize: '24px', marginBottom: '8px' }}>Additional Info</h3>
              <p style={{ fontSize: '14px', color: 'var(--white-card-secondary)', marginBottom: '32px' }}>
                Required by the organizer for application profiling.
              </p>

              {event.customQuestions.map((q, idx) => (
                <div key={idx} className="underline-input-group">
                  <label className="underline-label">{q}</label>
                  <input
                    type="text"
                    required
                    placeholder="Type your response here..."
                    value={customAnswers[q] || ''}
                    onChange={(e) => setCustomAnswers({ ...customAnswers, [q]: e.target.value })}
                    className="underline-input"
                  />
                </div>
              ))}

              <div style={{ display: 'flex', gap: '16px', marginTop: '20px' }}>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="underline-label"
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '14px' }}
                >
                  ← Back
                </button>
                <button type="submit" className="sidebar-btn-outline" style={{ flex: 1, background: '#0077FF', border: 'none' }}>
                  Continue →
                </button>
              </div>
            </form>
          )}

          {/* Step 3: Mock OTP Verification */}
          {step === 3 && (
            <div style={{ textAlign: 'center' }}>
              <h3 className="serif-title" style={{ fontSize: '24px', marginBottom: '8px' }}>Verify phone</h3>
              <p style={{ fontSize: '14px', color: 'var(--white-card-secondary)', marginBottom: '32px' }}>
                A 4-digit mock code was dispatched to {phone}.
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '24px' }}>
                {otpCode.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '12px',
                      border: '2px solid #D1D5DB',
                      textAlign: 'center',
                      fontSize: '24px',
                      fontWeight: '700',
                      outline: 'none',
                      color: 'var(--white-card-text)'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--accent-blue)'}
                    onBlur={(e) => e.target.style.borderColor = '#D1D5DB'}
                  />
                ))}
              </div>

              {otpError && (
                <div style={{ color: '#EF4444', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'center', marginBottom: '16px' }}>
                  <AlertCircle size={14} />
                  <span>{otpError}</span>
                </div>
              )}

              <p style={{ fontSize: '12px', color: 'var(--white-card-secondary)', marginBottom: '24px' }}>
                Hint: Type <span style={{ fontWeight: '700', color: 'var(--white-card-text)' }}>1 2 3 4</span> or any digits.
              </p>

              <div style={{ display: 'flex', gap: '16px' }}>
                <button
                  onClick={() => setStep(event.customQuestions.length > 0 ? 2 : 1)}
                  className="underline-label"
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '14px' }}
                >
                  ← Back
                </button>
                <button
                  onClick={handleVerifyOtp}
                  className="sidebar-btn-outline"
                  style={{ flex: 1, background: '#0077FF', border: 'none' }}
                >
                  Verify Code →
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Razorpay Gateway Simulator */}
          {step === 4 && (
            <div style={{ background: '#FFF', borderRadius: '16px', border: '1px solid #E5E7EB', padding: '24px', textAlign: 'center' }}>
              {paymentStatus === 'idle' ? (
                <>
                  <div style={{ background: '#111827', color: '#FFF', padding: '16px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontSize: '11px', textTransform: 'uppercase', opacity: 0.6 }}>RAZORPAY CHECKOUT</div>
                      <div style={{ fontSize: '14px', fontWeight: '700' }}>{event.title.split(':')[0]}</div>
                    </div>
                    <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--accent-cyan)' }}>₹499</div>
                  </div>

                  <p style={{ fontSize: '14px', color: '#4B5563', marginBottom: '24px' }}>
                    This is a **dummy payment gateway sandbox**.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <button
                      onClick={() => handleTriggerPayment(true)}
                      style={{
                        background: '#0077FF',
                        color: '#FFF',
                        border: 'none',
                        padding: '14px',
                        borderRadius: '9999px',
                        fontWeight: '700',
                        fontSize: '14px',
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      Simulate Success Checkout
                    </button>
                    <button
                      onClick={() => handleTriggerPayment(false)}
                      style={{
                        background: 'transparent',
                        color: '#EF4444',
                        border: '1px solid #FCA5A5',
                        padding: '12px',
                        borderRadius: '9999px',
                        fontWeight: '600',
                        fontSize: '13px',
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      Simulate Failure Checkout
                    </button>
                  </div>
                </>
              ) : paymentStatus === 'processing' ? (
                <div style={{ padding: '40px 0' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    border: '3px solid #E5E7EB',
                    borderTopColor: '#0077FF',
                    borderRadius: '50%',
                    margin: '0 auto 20px auto',
                    animation: 'spin 1s linear infinite'
                  }}></div>
                  <style>{`
                    @keyframes spin {
                      0% { transform: rotate(0deg); }
                      100% { transform: rotate(360deg); }
                    }
                  `}</style>
                  <h4 style={{ fontWeight: '700', fontSize: '16px', color: '#111827', marginBottom: '8px' }}>Processing Payment</h4>
                  <p style={{ fontSize: '13px', color: '#6B7280' }}>Verifying security credentials via Razorpay sandbox...</p>
                </div>
              ) : paymentStatus === 'success' ? (
                <div style={{ padding: '30px 0', color: '#10B981' }}>
                  <CheckCircle size={48} style={{ margin: '0 auto 16px auto' }} />
                  <h4 style={{ fontWeight: '700', fontSize: '18px', marginBottom: '8px' }}>Payment Approved</h4>
                  <p style={{ fontSize: '13px', color: '#6B7280' }}>Your seat is locked! Preparing your workspace console...</p>
                </div>
              ) : (
                <div style={{ padding: '30px 0', color: '#EF4444' }}>
                  <AlertCircle size={48} style={{ margin: '0 auto 16px auto' }} />
                  <h4 style={{ fontWeight: '700', fontSize: '18px', marginBottom: '8px' }}>Payment Declined</h4>
                  <p style={{ fontSize: '13px', color: '#6B7280', marginBottom: '24px' }}>Insufficent mock balances or sandbox rejection.</p>
                  <button
                    onClick={() => setPaymentStatus('idle')}
                    style={{
                      background: '#111827',
                      color: '#FFF',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '9999px',
                      fontSize: '13px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Retry Payment
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Step 5: Success & Viral Growth Share Hook */}
          {step === 5 && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', background: 'rgba(16, 185, 129, 0.1)', color: '#10B981', padding: '16px', borderRadius: '50%', marginBottom: '24px' }}>
                <CheckCircle size={36} />
              </div>
              
              <h3 className="serif-title" style={{ fontSize: '28px', marginBottom: '8px' }}>You're in!</h3>
              <p style={{ fontSize: '14px', color: 'var(--white-card-secondary)', marginBottom: '32px', lineHeight: '1.6' }}>
                Your ticket has been added to **My Participation**. Access your updates, checklist tasks, and final project submissions there.
              </p>

              {/* Share box */}
              <div style={{ background: 'rgba(0, 0, 0, 0.03)', border: '1px solid #E5E7EB', borderRadius: '16px', padding: '20px', marginBottom: '32px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <Share2 size={16} />
                  <span>Bring a colleague & earn +50 proto-2 Points!</span>
                </h4>
                <p style={{ fontSize: '12px', color: '#6B7280', marginBottom: '16px' }}>
                  Share your participation on socials. Your custom link rewards you referral badges!
                </p>

                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      background: '#1DA1F2',
                      color: '#FFF',
                      border: 'none',
                      borderRadius: '9999px',
                      padding: '10px 20px',
                      fontSize: '13px',
                      fontWeight: '600',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    <TwitterIcon size={14} />
                    <span>Post to X</span>
                  </a>

                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      background: '#25D366',
                      color: '#FFF',
                      border: 'none',
                      borderRadius: '9999px',
                      padding: '10px 20px',
                      fontSize: '13px',
                      fontWeight: '600',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    <MessageSquare size={14} />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <button
                onClick={() => {
                  if (onSuccess) onSuccess();
                  else onClose();
                }}
                style={{
                  background: '#111827',
                  color: '#FFF',
                  border: 'none',
                  borderRadius: '9999px',
                  width: '100%',
                  padding: '14px',
                  fontWeight: '700',
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)'
                }}
              >
                Go to Workspace Console →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
