import { useRef, useState } from 'react';
import { validate } from '../lib/validation.js';

/**
 * Form state with validation on blur and on submit.
 * - `fields(names)` validates a subset (used by the multi-step quote form).
 * - After a failed submit, focus moves to the error summary (`summaryRef`).
 */
export function useForm(initial, schema) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | sent | failed | handoff
  const [shown, setShown] = useState(false); // error summary visible
  const summaryRef = useRef(null);

  const set = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    // Re-check a field that already shows an error, so the message clears as soon as it is fixed.
    if (errors[name]) {
      setErrors((e) => {
        const { [name]: _drop, ...rest } = e;
        return { ...rest, ...validate(schema, next, [name]) };
      });
    }
  };

  const onChange = (e) => {
    const { name, type, checked, value } = e.target;
    set(name, type === 'checkbox' ? checked : value);
  };

  const onBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((er) => {
      const { [name]: _drop, ...rest } = er;
      return { ...rest, ...validate(schema, values, [name]) };
    });
  };

  /** Validates `names` (all by default). Returns true when valid; otherwise shows the summary. */
  const check = (names) => {
    const found = validate(schema, values, names);
    setErrors((er) => {
      const kept = Object.fromEntries(Object.entries(er).filter(([k]) => !names?.includes(k)));
      return names ? { ...kept, ...found } : found;
    });
    const ok = Object.keys(found).length === 0;
    setShown(!ok);
    if (!ok) requestAnimationFrame(() => summaryRef.current?.focus());
    return ok;
  };

  /** Props for an input bound to `name`, including its error wiring. */
  const bind = (name) => ({
    name,
    id: `f-${name}`,
    value: values[name] ?? '',
    onChange,
    onBlur,
    'aria-invalid': errors[name] ? true : undefined,
  });

  return {
    values,
    set,
    errors,
    touched,
    status,
    setStatus,
    shown,
    summaryRef,
    bind,
    check,
    setValues,
  };
}
