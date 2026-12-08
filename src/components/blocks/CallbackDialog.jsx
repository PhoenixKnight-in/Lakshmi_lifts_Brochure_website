import { useState } from 'react';
import { Link } from 'react-router';
import { Phone, ArrowRight } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Dialog from '../ui/Dialog.jsx';
import { Field, ErrorSummary, Honeypot } from '../ui/Field.jsx';
import FormOutcome from './FormOutcome.jsx';
import { useForm } from '../../hooks/useForm.js';
import { required, phone, maxLength, checked, normalisePhone } from '../../lib/validation.js';
import { canSend, sendForm, summarise } from '../../lib/web3forms.js';
import styles from './CallbackDialog.module.css';

const SUBJECT = 'Call back request';

const schema = {
  name: [required('Enter your name'), maxLength(80)],
  phone: [required('Enter a phone number we can call'), phone()],
  time: [maxLength(60)],
  consent: [checked('Tick the box so we can call you')],
};

const labels = { name: 'Name', phone: 'Phone', time: 'Best time to call', consent: 'Consent' };

const blank = { name: '', phone: '', time: '', consent: false, botcheck: false };

/**
 * "Request a call back" button and its form in a dialog: name and phone, with the product
 * filled in. Sends through Web3Forms; without a key it hands the details to WhatsApp or email.
 * @param {{ product: string }} props  Product name sent with the request, e.g. "Goods lifts".
 */
export default function CallbackDialog({ product }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const f = useForm(blank, schema);
  const { values, errors } = f;

  const fields = () => ({
    Product: product,
    Name: values.name.trim(),
    Phone: normalisePhone(values.phone),
    'Best time to call': values.time.trim(),
  });

  const close = () => {
    setOpen(false);
    if (f.status === 'sent') {
      f.setValues(blank);
      f.setStatus('idle');
    }
  };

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

  const done = f.status === 'sent' || f.status === 'handoff';

  return (
    <>
      <Button variant="secondary" icon={Phone} onClick={() => setOpen(true)}>
        Request a call back
      </Button>
      <Dialog open={open} onClose={close} label="Request a call back" className={styles.dialog}>
        <div className={styles.body}>
          {done ? (
            <FormOutcome
              status={f.status}
              subject={SUBJECT}
              summary={summarise(SUBJECT, fields())}
              sentText={`Thank you, ${values.name.trim()}. We will call you on ${values.phone} about ${product.toLowerCase()}.`}
            />
          ) : (
            <form
              onSubmit={submit}
              noValidate
              aria-labelledby="callback-title"
              className={styles.form}
            >
              <div>
                <h2 id="callback-title" className={styles.title}>
                  Request a call back
                </h2>
                <p className={styles.lead}>
                  Leave your number and an engineer will call you about {product.toLowerCase()}.
                </p>
              </div>
              {f.status === 'failed' && (
                <FormOutcome
                  status="failed"
                  reason={reason}
                  subject={SUBJECT}
                  summary={summarise(SUBJECT, fields())}
                  onRetry={submit}
                />
              )}
              <ErrorSummary
                errors={errors}
                labels={labels}
                summaryRef={f.summaryRef}
                visible={f.shown}
              />
              <Field id="f-name" label="Name" error={errors.name} required>
                {(a) => <input {...f.bind('name')} {...a} type="text" autoComplete="name" />}
              </Field>
              <Field id="f-phone" label="Phone" error={errors.phone} required>
                {(a) => (
                  <input
                    {...f.bind('phone')}
                    {...a}
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                  />
                )}
              </Field>
              <Field
                id="f-time"
                label="Best time to call"
                hint="For example, weekday mornings"
                optional
                error={errors.time}
              >
                {(a) => <input {...f.bind('time')} {...a} type="text" />}
              </Field>
              <div className={styles.consent}>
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
                  Call me about this request. Read how we handle your details in the{' '}
                  <Link to="/privacy">privacy notice</Link>.
                </label>
                {errors.consent && (
                  <p id="f-consent-error" className={styles.error}>
                    {errors.consent}
                  </p>
                )}
              </div>
              <Honeypot
                checked={values.botcheck}
                onChange={(e) => f.set('botcheck', e.target.checked)}
              />
              <Button type="submit" icon={ArrowRight} disabled={f.status === 'submitting'}>
                {f.status === 'submitting' ? 'Sending…' : 'Request the call'}
              </Button>
            </form>
          )}
        </div>
      </Dialog>
    </>
  );
}
