interface EnrollmentPayload {
  parentName: string;
  parentPhone: string;
  studentName: string;
  gradeLevel: string;
  notes: string;
  consent: 'yes';
}

export function initEnrollmentForm(): void {
  const form = document.getElementById('enrollment-form') as HTMLFormElement | null;
  if (!form) return;

  const status = document.getElementById('form-status');
  const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const whatsappBtn = document.getElementById('whatsapp-btn');

  const setStatus = (message: string, isError = false): void => {
    if (!status) return;
    status.textContent = message;
    status.classList.remove('hidden');
    status.classList.toggle('text-pamalo-green', !isError);
    status.classList.toggle('text-pamalo-red', isError);
  };

  const readField = (name: string): string => {
    const el = form.elements.namedItem(name) as
      | HTMLInputElement
      | HTMLTextAreaElement
      | HTMLSelectElement
      | null;
    return el ? el.value.trim() : '';
  };

  const validate = (): string | null => {
    if (!readField('parentName')) return 'Please enter the parent / guardian name.';
    const phone = readField('parentPhone');
    if (!phone) return 'Please enter a phone number.';
    if (!/^[+\d][\d\s\-()]{6,}$/.test(phone)) return 'Please enter a valid phone number.';
    if (!readField('studentName')) return "Please enter the learner's full name.";
    if (!readField('gradeLevel')) return 'Please select a 2027 entry level.';
    const consent = form.elements.namedItem('consent') as HTMLInputElement | null;
    if (!consent?.checked) return 'Please tick the data protection consent checkbox to continue.';
    return null;
  };

  const collect = (): EnrollmentPayload => ({
    parentName: readField('parentName'),
    parentPhone: readField('parentPhone'),
    studentName: readField('studentName'),
    gradeLevel: readField('gradeLevel'),
    notes: readField('notes'),
    consent: 'yes',
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const error = validate();
    if (error) {
      setStatus(error, true);
      return;
    }

    const action = form.action;
    if (!action || !action.startsWith('https://formspree.io/')) {
      setStatus('Form endpoint is not configured correctly. Please call us directly.', true);
      return;
    }

    const payload = collect();
    const consentBox = form.elements.namedItem('consent') as HTMLInputElement | null;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i><span>Sending…</span>';
    }
    setStatus('Submitting your inquiry…');

    try {
      const res = await fetch(action, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          parentName: payload.parentName,
          parentPhone: payload.parentPhone,
          studentName: payload.studentName,
          gradeLevel: payload.gradeLevel,
          notes: payload.notes,
          consent: payload.consent,
          _subject: `2027 Enrollment Inquiry: ${payload.studentName} (${payload.gradeLevel})`,
        }).toString(),
      });

      if (!res.ok) {
        // Surface the actual Formspree error in the console for debugging
        let errorBody = '';
        try {
          errorBody = await res.text();
        } catch {
          errorBody = '(no response body)';
        }
        console.error('Formspree rejected the submission:', res.status, errorBody);
        throw new Error(`Formspree returned ${res.status}`);
      }

      // Reset form
      form.reset();
      if (consentBox) consentBox.checked = false;

      // Open confirmation modal
      const openModal = (window as unknown as { openModal?: () => void }).openModal;
      const titleEl = document.getElementById('modal-title');
      const msgEl = document.getElementById('modal-message');
      if (titleEl) titleEl.textContent = `Thank You, ${payload.parentName}!`;
      if (msgEl) {
        msgEl.textContent = `Your 2027 enrollment inquiry for ${payload.studentName} (${payload.gradeLevel}) has been submitted. Our admissions team will contact you at ${payload.parentPhone} shortly.`;
      }
      openModal?.();

      setStatus('Inquiry submitted successfully.');
    } catch (err) {
      setStatus(
        'We could not submit your inquiry right now. Please call us on +254-748-172132 or try again.',
        true,
      );
      console.error(err);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML =
          '<i class="fa-solid fa-paper-plane text-pamalo-yellow"></i><span>Submit 2027 Inquiry</span>';
      }
    }
  });

  whatsappBtn?.addEventListener('click', () => {
    const error = validate();
    if (error) {
      setStatus(error, true);
      return;
    }
    const data = collect();
    const text = encodeURIComponent(
      `Hello Pamalo Junior School! My name is ${data.parentName}. I would like to enroll ${data.studentName} for the 2027 School Year (${data.gradeLevel}).${data.notes ? ' Notes: ' + data.notes : ''}`,
    );
    window.open(`https://wa.me/254748172132?text=${text}`, '_blank', 'noopener,noreferrer');
  });
}