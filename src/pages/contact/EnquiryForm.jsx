import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import { Field, ErrorSummary, Honeypot } from '../../components/ui/Field.jsx';
import FormOutcome from '../../components/blocks/FormOutcome.jsx';
import { useForm } from '../../hooks/useForm.js';
import {
  required,
  phone,
  email,
  maxLength,
  checked,
  normalisePhone,
} from '../../lib/validation.js';
import { canSend, sendForm, summarise } from '../../lib/web3forms.js';
import { requirements, requirementLabel } from '../../data/enquiry.js';
import styles from './EnquiryForm.module.css';

const schema = {
  name: [required('Enter your name'), maxLength(80)],
  phone: [required('Enter a phone number we can call'), phone()],
  email: [email()],
  requirement: [required('Choose what you need')],
  town: [maxLength(60)],
  message: [maxLength(1000)],
  consent: [checked('Tick the box so we can contact you about this enquiry')],
};

const labels = {
  name: 'Name',
  phone: 'Phone',
  email: 'Email',
  requirement: 'What you need',
  town: 'Town',
  message: 'Message',
  consent: 'Consent',
};

const SUBJECT = 'Website enquiry';

/** The contact page enquiry: short, one step, sent to the client's inbox. */
export default function EnquiryForm() {
  const f = useForm(
    {
      name: '',
      phone: '',
      email: '',
      requirement: '',
      town: '',
      message: '',
      consent: false,
      botcheck: false,
    },
    schema,
  );
  const [reason, setReason] = useState('');
  const { values, errors } = f;

  const fields = () => ({
    Name: values.name.trim(),
    Phone: normalisePhone(values.phone),
    Email: values.email.trim(),
    Requirement: requirementLabel(values.requirement),
    Town: values.town.trim(),
    Message: values.message.trim(),
  });

  const submit = async (e) => {
    e?.preventDefault();
    if (f.status === 'submitting') return;
    if (!f.check()) return;
    if (!canSend()) {
      f.setStatus('handoff');
      return;
    }
    f.setStatus('submitting');
    const res = await sendForm({ subject: SUBJECT, fields: fields(), botcheck: values.botcheck });
    if (res.ok) f.setStatus('sent');
    else {
      setReason(res.message);
      f.setStatus('failed');
    }
  };

  if (f.status === 'sent' || f.status === 'handoff')
    return (
      <FormOutcome
        status={f.status}
        subject={SUBJECT}
        summary={summarise(SUBJECT, fields())}
        sentText={`Thank you, ${values.name.trim()}. We will call you on ${values.phone} to talk about your building.`}
      />
    );

  return (
    <form className={styles.form} onSubmit={submit} noValidate aria-labelledby="enquiry-title">
      <h2 id="enquiry-title" className={styles.title}>
        Send an enquiry
      </h2>
      {f.status === 'failed' && (
        <FormOutcome
          status="failed"
          reason={reason}
          subject={SUBJECT}
          summary={summarise(SUBJECT, fields())}
          onRetry={submit}
        />
      )}
      <ErrorSummary errors={errors} labels={labels} summaryRef={f.summaryRef} visible={f.shown} />

      <div className={styles.row}>
        <Field id="f-name" label="Name" error={errors.name} required>
          {(a) => <input {...f.bind('name')} {...a} type="text" autoComplete="name" />}
        </Field>
        <Field
          id="f-phone"
          label="Phone"
          hint="We call back on this number"
          error={errors.phone}
          required
        >
          {(a) => (
            <input {...f.bind('phone')} {...a} type="tel" autoComplete="tel" inputMode="tel" />
          )}
        </Field>
      </div>
      <div className={styles.row}>
        <Field id="f-email" label="Email" optional error={errors.email}>
          {(a) => <input {...f.bind('email')} {...a} type="email" autoComplete="email" />}
        </Field>
        <Field id="f-town" label="Town" optional error={errors.town}>
          {(a) => <input {...f.bind('town')} {...a} type="text" autoComplete="address-level2" />}
        </Field>
      </div>
      <Field id="f-requirement" label="What you need" error={errors.requirement} required>
        {(a) => (
          <select {...f.bind('requirement')} {...a}>
            <option value="">Choose one</option>
            {requirements.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field
        id="f-message"
        label="Message"
        optional
        hint="Number of floors, the building, anything we should know"
        error={errors.message}
      >
        {(a) => <textarea {...f.bind('message')} {...a} rows={5} />}
      </Field>

      <div className={styles.consent} id="f-consent-wrap">
        <input
          id="f-consent"
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={(e) => f.set('consent', e.target.checked)}
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? 'f-consent-error' : undefined}
          className={styles.check}
        />
        <label htmlFor="f-consent">
          Contact me about this enquiry. Read how we handle your details in the{' '}
          <Link to="/privacy">privacy notice</Link>.
        </label>
        {errors.consent && (
          <p id="f-consent-error" className={styles.error}>
            {errors.consent}
          </p>
        )}
      </div>

      <Honeypot checked={values.botcheck} onChange={(e) => f.set('botcheck', e.target.checked)} />

      <div className={styles.actions}>
        <Button type="submit" icon={ArrowRight} disabled={f.status === 'submitting'}>
          {f.status === 'submitting' ? 'Sending…' : 'Send enquiry'}
        </Button>
        <p className={styles.note}>
          Prefer a detailed quotation? <Link to="/quote">Use the quote form</Link>
        </p>
      </div>
    </form>
  );
}
