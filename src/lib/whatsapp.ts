import { ACADEMY_INFO, COURSES } from '../data/academy';
import type { CourseId, EnquiryPayload } from '../types/academy';

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage?.trim() || ACADEMY_INFO.defaultWhatsAppMessage;
  return `https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getCourseDisplayName(courseId: CourseId | ''): string {
  if (!courseId) return 'Not specified';
  const found = COURSES.find((c) => c.id === courseId);
  return found ? found.title : courseId.toUpperCase();
}

export function buildEnquiryWhatsAppMessage(payload: EnquiryPayload): string {
  const lines = [
    `Hello ${ACADEMY_INFO.name},`,
    `I would like to submit an admission enquiry:`,
    `• Student Name: ${payload.studentName}`,
  ];

  if (payload.parentName.trim()) {
    lines.push(`• Parent / Guardian: ${payload.parentName.trim()}`);
  }
  lines.push(`• Mobile Number: ${payload.mobile}`);
  if (payload.email.trim()) {
    lines.push(`• Email: ${payload.email.trim()}`);
  }
  if (payload.course) {
    lines.push(`• Interested Course: ${getCourseDisplayName(payload.course)}`);
  }
  if (payload.currentClass.trim()) {
    lines.push(`• Current Class: ${payload.currentClass.trim()}`);
  }
  if (payload.message.trim()) {
    lines.push(`• Message: ${payload.message.trim()}`);
  }

  lines.push('', 'Please share batch details, timings, and the admission process.');
  return lines.join('\n');
}
