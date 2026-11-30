import { initMobileMenu } from './mobileMenu';
import { initClipboard } from './clipboard';
import { initModal } from './modal';
import { initEnrollmentForm } from './enrollmentForm';

function initGradePreselect(): void {
  // Grade card CTAs set data-grade-value; clicking one prefills the form select
  document.querySelectorAll<HTMLAnchorElement>('.grade-cta').forEach((link) => {
    link.addEventListener('click', () => {
      const value = link.dataset.gradeValue;
      const select = document.getElementById('gradeLevel') as HTMLSelectElement | null;
      if (value && select) {
        // Wait a tick so the #enroll anchor jump completes first
        window.setTimeout(() => {
          select.value = value;
        }, 50);
      }
    });
  });
}

function boot(): void {
  initMobileMenu();
  initClipboard();
  initModal();
  initEnrollmentForm();
  initGradePreselect();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}