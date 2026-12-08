import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import { Field, Choices, ErrorSummary, Honeypot } from '../../components/ui/Field.jsx';
import FormOutcome from '../../components/blocks/FormOutcome.jsx';
import { useForm } from '../../hooks/useForm.js';
import {
  required,
  phone,
  email,
  maxLength,
  range,
  checked,
  normalisePhone,
} from '../../lib/validation.js';
import { canSend, sendForm, summarise } from '../../lib/web3forms.js';
import {
  requirements,
  requirementLabel,
  buildingTypes,
  timelines,
  shaftStates,
  contactPrefs,
} from '../../data/enquiry.js';
import { designs } from '../../data/designs.js';
import { locations } from '../../data/locations.js';
import styles from './QuoteForm.module.css';

const STORE = 'lakshmi-quote-draft';
const SUBJECT = 'Quote request';

const steps = [
  { id: 'lift', title: 'Your lift', fields: ['requirement', 'building', 'floors', 'capacity'] },
  { id: 'site', title: 'Your site', fields: ['town', 'timeline', 'shaft', 'notes'] },
  {
    id: 'you',
    title: 'Your details',
    fields: ['name', 'phone', 'email', 'contactPref', 'consent'],
  },
];

const schema = {
  requirement: [required('Choose what you need')],
  building: [required('Choose the type of building')],
  floors: [range(1, 60, 'Enter the number of floors, from 1 to 60')],
  capacity: [maxLength(60)],
  town: [required('Choose the town, or "Another town"')],
  timeline: [required('Choose when you need it')],
  notes: [maxLength(1000)],
  name: [required('Enter your name'), maxLength(80)],
  phone: [required('Enter a phone number we can call'), phone()],
  email: [
    email(),
    (v, all) =>
      all.contactPref === 'email' && !v
        ? 'Enter an email address, or choose another way to reply'
        : '',
  ],
  contactPref: [required('Choose how we should reply')],
  consent: [checked('Tick the box so we can contact you about this request')],
};

const labels = {
  requirement: 'What you need',
  building: 'Building',
  floors: 'Floors',
  capacity: 'Capacity',
  town: 'Town',
  timeline: 'When',
  shaft: 'Lift shaft',
  notes: 'Notes',
  name: 'Name',
  phone: 'Phone',
  email: 'Email',
  contactPref: 'Reply by',
  consent: 'Consent',
};

const blank = {
  requirement: '',
  building: '',
  floors: '',
  capacity: '',
  town: '',
  timeline: '',
  shaft: '',
  designs: [],
  notes: '',
  name: '',
  phone: '',
  email: '',
  contactPref: 'call',
  consent: false,
  botcheck: false,
};

const readDraft = () => {
  try {
    return JSON.parse(sessionStorage.getItem(STORE)) ?? {};
  } catch {
    return {};
  }
};

const designName = (id) => designs.find((d) => d.id === id)?.name ?? id;
const labelOf = (list, id) => list.find((o) => o.id === id)?.label ?? id;

/**
 * Three-step quote request. Answers are kept in session storage so the visitor can leave to look
 * at designs and come back. `?type=` and `?design=` prefill the first answers.
 */
export default function QuoteForm() {
  const [params] = useSearchParams();
  const [initial] = useState(() => {
    const draft = readDraft();
    const type = params.get('type');
    const picked = (params.get('design') ?? '')
      .split(',')
      .filter((id) => designs.some((d) => d.id === id));
    return {
      ...blank,
      ...draft,
      botcheck: false,
      ...(requirements.some((r) => r.id === type) ? { requirement: type } : {}),
      designs: [...new Set([...(draft.designs ?? []), ...picked])],
    };
  });
  const f = useForm(initial, schema);
  const { values, errors } = f;
  const [step, setStep] = useState(0);
  const [reason, setReason] = useState('');
  const headingRef = useRef(null);
  const moved = useRef(false);

  // Keep the draft (without consent or the trap field) for this browser session.
  useEffect(() => {
    const { consent: _c, botcheck: _b, ...keep } = values;
    sessionStorage.setItem(STORE, JSON.stringify(keep));
  }, [values]);

  // Move focus to the step heading after Next/Back so the change is announced.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step]);

  const go = (to) => {
    moved.current = true;
    setStep(to);
    window.scrollTo({ top: 0 });
  };
  const next = () => {
    if (f.check(steps[step].fields)) go(step + 1);
  };

  const fields = () => ({
    Requirement: requirementLabel(values.requirement),
    Building: values.building,
    Floors: values.floors,
    Capacity: values.capacity.trim(),
    Town: values.town,
    When: labelOf(timelines, values.timeline),
    'Lift shaft': values.shaft ? labelOf(shaftStates, values.shaft) : '',
    Designs: values.designs.map(designName).join(', '),
    Notes: values.notes.trim(),
    Name: values.name.trim(),
    Phone: normalisePhone(values.phone),
    Email: values.email.trim(),
    'Reply by': labelOf(contactPrefs, values.contactPref),
  });

  const submit = async (e) => {
    e?.preventDefault();
    if (step < steps.length - 1) return next();
    if (f.status === 'submitting') return;
    if (!f.check(steps[step].fields)) return;
    if (!canSend()) {
      f.setStatus('handoff');
      return;
    }
    f.setStatus('submitting');
    const res = await sendForm({ subject: SUBJECT, fields: fields(), botcheck: values.botcheck });
    if (res.ok) {
      sessionStorage.removeItem(STORE);
      f.setStatus('sent');
    } else {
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
        sentText={`Thank you, ${values.name.trim()}. We will ${
          values.contactPref === 'call'
            ? `call you on ${values.phone}`
            : `reply by ${labelOf(contactPrefs, values.contactPref)}`
        } to arrange the site survey.`}
      />
    );

  const current = steps[step];
  const townOptions = [...locations.map((l) => l.name), 'Another town'];

  return (
    <form className={styles.form} onSubmit={submit} noValidate aria-labelledby="quote-step-title">
      <ol role="list" className={styles.progress} aria-label="Progress">
        {steps.map((s, i) => (
          <li
            key={s.id}
            className={`${styles.stop} ${i === step ? styles.here : ''} ${i < step ? styles.done : ''}`}
            aria-current={i === step ? 'step' : undefined}
          >
            <span className={styles.stopNo}>{i + 1}</span>
            <span className={styles.stopName}>{s.title}</span>
          </li>
        ))}
      </ol>

      <h2 id="quote-step-title" ref={headingRef} tabIndex={-1} className={styles.stepTitle}>
        <span className={styles.stepCount}>
          Step {step + 1} of {steps.length}
        </span>
        {current.title}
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

      {step === 0 && (
        <div className={styles.fields}>
          <Choices
            name="requirement"
            legend="What do you need?"
            options={requirements}
            value={values.requirement}
            onChange={(v) => f.set('requirement', v)}
            error={errors.requirement}
          />
          <div className={styles.row}>
            <Field id="f-building" label="Type of building" error={errors.building} required>
              {(a) => (
                <select {...f.bind('building')} {...a}>
                  <option value="">Choose one</option>
                  {buildingTypes.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              )}
            </Field>
            <Field
              id="f-floors"
              label="Floors the lift serves"
              hint="Count the ground floor"
              optional
              error={errors.floors}
            >
              {(a) => (
                <input
                  {...f.bind('floors')}
                  {...a}
                  type="number"
                  inputMode="numeric"
                  min="1"
                  max="60"
                />
              )}
            </Field>
          </div>
          <Field
            id="f-capacity"
            label="Capacity"
            hint="People or kilograms, if you know it"
            optional
            error={errors.capacity}
          >
            {(a) => <input {...f.bind('capacity')} {...a} type="text" />}
          </Field>
        </div>
      )}

      {step === 1 && (
        <div className={styles.fields}>
          <Field id="f-town" label="Town" error={errors.town} required>
            {(a) => (
              <select {...f.bind('town')} {...a}>
                <option value="">Choose one</option>
                {townOptions.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Choices
            name="timeline"
            legend="When do you need it?"
            options={timelines}
            value={values.timeline}
            onChange={(v) => f.set('timeline', v)}
            error={errors.timeline}
          />
          <Choices
            name="shaft"
            legend="Is there a lift shaft?"
            hint="Optional"
            options={shaftStates}
            value={values.shaft}
            onChange={(v) => f.set('shaft', v)}
          />
          <div className={styles.designs}>
            <p className={styles.designsTitle}>Finishes you like</p>
            {values.designs.length > 0 ? (
              <ul role="list" className={styles.chips}>
                {values.designs.map((id) => (
                  <li key={id} className={styles.chip}>
                    {designName(id)}
                    <button
                      type="button"
                      className={styles.chipRemove}
                      onClick={() =>
                        f.set(
                          'designs',
                          values.designs.filter((x) => x !== id),
                        )
                      }
                    >
                      <X size={16} strokeWidth={1.5} aria-hidden="true" />
                      <span className="visually-hidden">Remove {designName(id)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.muted}>None chosen yet.</p>
            )}
            <Link to="/designs" className={styles.inlineLink}>
              Browse designs and add finishes
            </Link>
          </div>
          <Field
            id="f-notes"
            label="Anything else"
            optional
            hint="Shaft size, an old lift to replace, access to the site"
            error={errors.notes}
          >
            {(a) => <textarea {...f.bind('notes')} {...a} rows={4} />}
          </Field>
        </div>
      )}

      {step === 2 && (
        <div className={styles.fields}>
          <div className={styles.row}>
            <Field id="f-name" label="Name" error={errors.name} required>
              {(a) => <input {...f.bind('name')} {...a} type="text" autoComplete="name" />}
            </Field>
            <Field id="f-phone" label="Phone" error={errors.phone} required>
              {(a) => (
                <input {...f.bind('phone')} {...a} type="tel" autoComplete="tel" inputMode="tel" />
              )}
            </Field>
          </div>
          <Field
            id="f-email"
            label="Email"
            optional={values.contactPref !== 'email'}
            error={errors.email}
          >
            {(a) => <input {...f.bind('email')} {...a} type="email" autoComplete="email" />}
          </Field>
          <Choices
            name="contactPref"
            legend="How should we reply?"
            options={contactPrefs}
            value={values.contactPref}
            onChange={(v) => f.set('contactPref', v)}
            error={errors.contactPref}
            columns={3}
          />

          <div className={styles.review}>
            <p className={styles.reviewTitle}>Your answers</p>
            <dl className={styles.reviewList}>
              {[
                ['What you need', requirementLabel(values.requirement), 0],
                [
                  'Building',
                  [values.building, values.floors && `${values.floors} floors`]
                    .filter(Boolean)
                    .join(', '),
                  0,
                ],
                ['Town', values.town, 1],
                ['When', labelOf(timelines, values.timeline), 1],
                ['Finishes', values.designs.map(designName).join(', ') || 'None chosen', 1],
              ].map(([k, v, s]) => (
                <div key={k} className={styles.reviewRow}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                  <dd>
                    <button type="button" className={styles.change} onClick={() => go(s)}>
                      Change<span className="visually-hidden"> {k.toLowerCase()}</span>
                    </button>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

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
              Contact me about this request. Read how we handle your details in the{' '}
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
        </div>
      )}

      <div className={styles.nav}>
        {step > 0 && (
          <Button variant="secondary" onClick={() => go(step - 1)} className={styles.back}>
            <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" /> Back
          </Button>
        )}
        <Button type="submit" icon={ArrowRight} disabled={f.status === 'submitting'}>
          {step < steps.length - 1
            ? `Next: ${steps[step + 1].title.toLowerCase()}`
            : f.status === 'submitting'
              ? 'Sending…'
              : 'Send quote request'}
        </Button>
      </div>
    </form>
  );
}
