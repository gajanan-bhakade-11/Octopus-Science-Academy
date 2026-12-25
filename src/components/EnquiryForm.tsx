import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { CLASS_OPTIONS, COURSES } from '../data/academy';
import {
  isBackendConfigured,
  submitEnquiry,
  validateEmail,
  validateIndianMobile,
  type EnquirySubmitResult,
} from '../lib/enquiryService';
import { buildEnquiryWhatsAppMessage, buildWhatsAppUrl } from '../lib/whatsapp';
import type { CourseId, EnquiryPayload } from '../types/academy';

interface EnquiryFormProps {
  source: EnquiryPayload['source'];
  defaultCourse?: CourseId | '';
  compact?: boolean;
  formIdPrefix?: string;
}

interface FieldErrors {
  studentName?: string;
  mobile?: string;
  email?: string;
  course?: string;
}

export function EnquiryForm({
  source,
  defaultCourse = '',
  compact = false,
  formIdPrefix = 'enquiry',
}: EnquiryFormProps) {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState<CourseId | ''>(defaultCourse);
  const [currentClass, setCurrentClass] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<EnquirySubmitResult | null>(null);
  const [whatsAppFallbackUrl, setWhatsAppFallbackUrl] = useState<string | null>(null);

  const backendReady = isBackendConfigured();

  useEffect(() => {
    setCourse(defaultCourse);
  }, [defaultCourse]);

  const validate = (): boolean => {
    const next: FieldErrors = {};

    if (!studentName.trim() || studentName.trim().length < 2) {
      next.studentName = 'Please enter the student’s full name.';
    }

    if (!mobile.trim()) {
      next.mobile = 'Please enter a valid 10-digit mobile number.';
    } else if (!validateIndianMobile(mobile)) {
      next.mobile = 'Enter a valid Indian mobile number (10 digits starting with 6–9).';
    }

    if (email.trim() && !validateEmail(email)) {
      next.email = 'Please enter a valid email address or leave it blank.';
    }

    if (!compact && !course) {
      next.course = 'Please select an interested course.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setResult(null);
    setWhatsAppFallbackUrl(null);

    if (!validate()) return;

    const payload: EnquiryPayload = {
      studentName: studentName.trim(),
      parentName: parentName.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      course,
      currentClass,
      message: message.trim(),
      source,
    };

    const waUrl = buildWhatsAppUrl(buildEnquiryWhatsAppMessage(payload));
    setSubmitting(true);

    const outcome = await submitEnquiry(payload);
    setSubmitting(false);
    setResult(outcome);

    if (outcome.status === 'submitted') {
      setStudentName('');
      setParentName('');
      setMobile('');
      setEmail('');
      setCurrentClass('');
      setMessage('');
      if (!defaultCourse) setCourse('');
      setErrors({});
    } else {
      setWhatsAppFallbackUrl(waUrl);
    }
  };

  const id = (name: string) => `${formIdPrefix}-${name}`;
  const inputBase =
    'mt-1.5 w-full rounded-xl border border-[#CEDAF0] bg-white px-3.5 py-2.5 text-sm text-[#101D3A] placeholder:text-[#8A9BB8] transition-colors focus:border-[#245BDB] focus:outline-none focus:ring-3 focus:ring-[#245BDB]/15';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {!backendReady && (
        <div className="flex items-start gap-2.5 rounded-xl border border-[#FFD8B8] bg-[#FFF8F2] px-3.5 py-2.5 text-xs leading-relaxed text-[#7E4312]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A32]" />
          <span>
            <strong>Direct WhatsApp Fallback Active:</strong> No online database backend is configured yet. Submitting this form validates your details and generates a pre-filled WhatsApp enquiry—it will never show a fake saved confirmation.
          </span>
        </div>
      )}

      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
        <div>
          <label htmlFor={id('student')} className="block text-xs font-semibold text-[#101D3A]">
            Student Name <span className="text-[#D64545]">*</span>
          </label>
          <input
            id={id('student')}
            type="text"
            required
            autoComplete="name"
            placeholder="e.g., Aarav Deshmukh"
            value={studentName}
            onChange={(e) => {
              setStudentName(e.target.value);
              if (errors.studentName) setErrors((prev) => ({ ...prev, studentName: undefined }));
            }}
            aria-invalid={Boolean(errors.studentName)}
            className={`${inputBase} ${errors.studentName ? 'border-[#D64545]' : ''}`}
          />
          {errors.studentName && (
            <p className="mt-1 text-[11.5px] font-medium text-[#C53030]">{errors.studentName}</p>
          )}
        </div>

        {!compact && (
          <div>
            <label htmlFor={id('parent')} className="block text-xs font-semibold text-[#101D3A]">
              Parent / Guardian Name
            </label>
            <input
              id={id('parent')}
              type="text"
              placeholder="Optional"
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              className={inputBase}
            />
          </div>
        )}

        <div>
          <label htmlFor={id('mobile')} className="block text-xs font-semibold text-[#101D3A]">
            Mobile Number <span className="text-[#D64545]">*</span>
          </label>
          <input
            id={id('mobile')}
            type="tel"
            inputMode="numeric"
            required
            autoComplete="tel"
            placeholder="10-digit mobile number"
            value={mobile}
            onChange={(e) => {
              setMobile(e.target.value);
              if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: undefined }));
            }}
            aria-invalid={Boolean(errors.mobile)}
            className={`${inputBase} ${errors.mobile ? 'border-[#D64545]' : ''}`}
          />
          {errors.mobile && (
            <p className="mt-1 text-[11.5px] font-medium text-[#C53030]">{errors.mobile}</p>
          )}
        </div>

        {!compact && (
          <div>
            <label htmlFor={id('email')} className="block text-xs font-semibold text-[#101D3A]">
              Email Address
            </label>
            <input
              id={id('email')}
              type="email"
              autoComplete="email"
              placeholder="Optional"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              className={`${inputBase} ${errors.email ? 'border-[#D64545]' : ''}`}
            />
            {errors.email && (
              <p className="mt-1 text-[11.5px] font-medium text-[#C53030]">{errors.email}</p>
            )}
          </div>
        )}

        <div>
          <label htmlFor={id('course')} className="block text-xs font-semibold text-[#101D3A]">
            Interested Course {!compact && <span className="text-[#D64545]">*</span>}
          </label>
          <select
            id={id('course')}
            value={course}
            onChange={(e) => {
              setCourse(e.target.value as CourseId | '');
              if (errors.course) setErrors((prev) => ({ ...prev, course: undefined }));
            }}
            aria-invalid={Boolean(errors.course)}
            className={`${inputBase} ${errors.course ? 'border-[#D64545]' : ''}`}
          >
            <option value="">Select a program</option>
            {COURSES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
          {errors.course && (
            <p className="mt-1 text-[11.5px] font-medium text-[#C53030]">{errors.course}</p>
          )}
        </div>

        {!compact && (
          <div>
            <label htmlFor={id('class')} className="block text-xs font-semibold text-[#101D3A]">
              Current Class
            </label>
            <select
              id={id('class')}
              value={currentClass}
              onChange={(e) => setCurrentClass(e.target.value)}
              className={inputBase}
            >
              <option value="">Select current class</option>
              {CLASS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div>
        <label htmlFor={id('message')} className="block text-xs font-semibold text-[#101D3A]">
          Message / Question
        </label>
        <textarea
          id={id('message')}
          rows={compact ? 3 : 3}
          placeholder="Ask about batch timings, admission process, syllabus, or counselling..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputBase} resize-y`}
        />
      </div>

      {/* Feedback Banner */}
      {result && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border p-4 text-xs leading-relaxed sm:text-[13px] ${
            result.status === 'submitted'
              ? 'border-[#B6E6C9] bg-[#F1FBF5] text-[#14532D]'
              : result.status === 'backend_unconfigured'
                ? 'border-[#FFD8B8] bg-[#FFF8F2] text-[#7E4312]'
                : 'border-[#F5B7B7] bg-[#FFF5F5] text-[#8B1E1E]'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {result.status === 'submitted' ? (
              <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1FA855]" />
            ) : (
              <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0" />
            )}
            <div className="flex-1">
              <p className="font-semibold">{result.message}</p>
              {whatsAppFallbackUrl && (
                <a
                  href={whatsAppFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#1FA855] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#198F47]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send This Enquiry via WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF8A32] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(255,138,50,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EE7922] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Enquiry
            </>
          )}
        </button>

        <a
          href={buildWhatsAppUrl(
            buildEnquiryWhatsAppMessage({
              studentName: studentName.trim() || 'Student',
              parentName: parentName.trim(),
              mobile: mobile.trim() || 'To be shared',
              email: email.trim(),
              course,
              currentClass,
              message: message.trim(),
              source,
            })
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCE6F8] bg-[#F5F8FF] px-5 py-3.5 text-sm font-semibold text-[#101D3A] transition-colors hover:border-[#1FA855] hover:bg-[#F1FBF5] hover:text-[#146C38] sm:w-auto"
        >
          <MessageCircle className="h-4 w-4 text-[#1FA855]" />
          WhatsApp Enquiry
        </a>
      </div>
    </form>
  );
}
