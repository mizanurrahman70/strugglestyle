'use client';

import { useState } from 'react';
import { submitQuote } from '@/services/quote';
import { prefersReducedMotion } from '@/utils/motion';
import { validate } from '../utils';

const EMPTY = { target: '', delivery: '', message: '', name: '', company: '', email: '', phone: '', country: '' };

// Form state for the quote page: the values (seeded from the address), ticked categories, chosen
// file names, failing fields and the sent flag, plus the change and submit handlers. The form and
// card refs belong to the component and are used only inside the submit handler.
export function useQuoteForm({ prefill, builder, email, countries, cardRef, formRef }) {
  const [values, setValues] = useState({ ...EMPTY, country: countries[0] ?? '', ...prefill.fields });
  const [selected, setSelected] = useState(prefill.categories);
  const [fileNames, setFileNames] = useState([]);
  const [errors, setErrors] = useState([]);
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((list) => list.filter((n) => n !== name));
  };
  const onToggle = (name) =>
    setSelected((list) => (list.includes(name) ? list.filter((n) => n !== name) : [...list, name]));
  const onFiles = (files) => setFileNames([...files].map((f) => f.name));

  const onSubmit = (e) => {
    e.preventDefault();
    const failing = validate(values);
    setErrors(failing);
    if (failing.length) {
      formRef.current.elements[failing[0]].focus();
      return;
    }
    submitQuote({ to: email, fields: values, categories: selected, files: fileNames, builder });
    setSent(true);
    cardRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  };

  return { values, selected, fileNames, errors, sent, onChange, onToggle, onFiles, onSubmit };
}
