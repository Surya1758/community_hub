import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What is the upfront cost of joining the Community Hub?',
      a: 'There is zero upfront cost. For our v0.01 MVP, the application fee is completely waived, and all workshops, meetups, and design sprints are fully accessible.'
    },
    {
      q: 'How does the Razorpay checkout work in this sandbox?',
      a: 'During the checkout phase, a dummy payment window will trigger. You can simulate a successful transaction (approves seat immediately) or a failed transaction (declines enrollment) to test the registration consoles.'
    },
    {
      q: 'Where do I find the resources and templates for my registered events?',
      a: 'Once you successfully register, navigate to the "Events" page, select "My Participation" in the inner sidebar, click on your registered event, and click "Resource Center". Organizers will post links, slide decks, and code starter files there.'
    },
    {
      q: 'What is the team formation rule for competitions?',
      a: 'You can compete solo or form a team of up to 4 members. You can find and invite team members directly during the registration flow or via comment check-ins on the announcements updates board.'
    },
    {
      q: 'How do I submit my deliverables in competitions?',
      a: 'Inside the My Participation workspace console for your competition, click the "Project Submission" subtab. You will need to enter your Project Title, description, and copy-paste your Figma prototype or GitHub repository URL. Once submitted, your status changes to "Submitted" and becomes visible to judges.'
    }
  ];

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      {/* Header */}
      <div className="app-header" style={{ textAlign: 'center', marginBottom: '48px', display: 'block' }}>
        <h2 className="serif-title" style={{ fontSize: '36px', marginBottom: '8px' }}>Frequently Asked Questions</h2>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
          Quick answers to registration flows, payments, templates, and workspace modules.
        </p>
      </div>

      {/* Accordion List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              style={{
                background: 'var(--bg-console)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '16px',
                overflow: 'hidden',
                transition: 'var(--transition-smooth)'
              }}
            >
              {/* Question Header */}
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                style={{
                  width: '100%',
                  padding: '24px',
                  background: 'transparent',
                  border: 'none',
                  textAlign: 'left',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  color: 'var(--text-primary)',
                  fontSize: '16px',
                  fontWeight: '600'
                }}
              >
                <span>{faq.q}</span>
                <span style={{ color: 'var(--accent-cyan)' }}>
                  {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>

              {/* Answer Content */}
              {isOpen && (
                <div style={{
                  padding: '0 24px 24px 24px',
                  fontSize: '14px',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.6',
                  borderTop: '1px solid rgba(255,255,255,0.02)'
                }}>
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
