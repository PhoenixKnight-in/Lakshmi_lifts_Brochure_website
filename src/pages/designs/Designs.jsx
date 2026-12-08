import { useMemo, useState } from 'react';
import { useLocation } from 'react-router';
import { ArrowRight, Check, Plus, Expand } from 'lucide-react';
import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section from '../../components/ui/Section.jsx';
import Button from '../../components/ui/Button.jsx';
import Photo from '../../components/ui/Photo.jsx';
import DesignSwatch from '../../components/blocks/DesignSwatch.jsx';
import Lightbox from '../../components/blocks/Lightbox.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import { designGroups, designs } from '../../data/designs.js';
import styles from './Designs.module.css';

const groupName = Object.fromEntries(designGroups.map((g) => [g.id, g.name]));

export default function Designs() {
  const { hash } = useLocation();
  const initial = hash.slice(1);
  const [filter, setFilter] = useState(() =>
    designGroups.some((g) => g.id === initial) ? initial : 'all',
  );
  const [picked, setPicked] = useState([]);
  const [open, setOpen] = useState(null);

  const shown = useMemo(
    () => (filter === 'all' ? designs : designs.filter((d) => d.group === filter)),
    [filter],
  );
  const items = shown.map((d) => ({
    ...d,
    slot: d.photo,
    title: d.name,
    text: `${groupName[d.group]}. ${d.text}`,
  }));

  const choose = (id) => {
    setFilter(id);
    window.history.replaceState(null, '', id === 'all' ? '/designs' : `/designs#${id}`);
  };
  const toggle = (id) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  // A render function, not a nested component, so the button keeps focus when toggled.
  const pickButton = (d, className) => {
    const on = picked.includes(d.id);
    return (
      <button
        type="button"
        aria-pressed={on}
        aria-label={`${on ? 'Added to quote' : 'Add to quote'}: ${d.name}`}
        className={`${styles.pick} ${on ? styles.picked : ''} ${className ?? ''}`}
        onClick={() => toggle(d.id)}
      >
        {on ? (
          <Check size={16} strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <Plus size={16} strokeWidth={1.5} aria-hidden="true" />
        )}
        {on ? 'Added to quote' : 'Add to quote'}
      </button>
    );
  };

  return (
    <>
      <Seo
        title="Lift designs and finishes"
        description="Car interiors, automatic and manual doors, operating panels, controllers and ceilings for passenger, goods, stretcher and home lifts. Pick the finishes for your quotation."
      />
      <PageHead
        title="Doors, cars and panels, chosen to match the building"
        lead="Pick the finishes you like and add them to your quote. Photographs are reference pictures; drawn samples stand in where a photograph is still being prepared."
      />

      <Section id="catalogue" labelledBy="catalogue-title">
        <h2 id="catalogue-title" className="visually-hidden">
          Design options
        </h2>
        <div className={styles.toolbar}>
          <div role="group" aria-label="Show options for" className={styles.filters}>
            {[{ id: 'all', name: 'All options' }, ...designGroups].map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={filter === g.id}
                className={styles.filter}
                onClick={() => choose(g.id)}
              >
                {g.name}
                <span className={styles.count}>
                  {g.id === 'all' ? designs.length : designs.filter((d) => d.group === g.id).length}
                </span>
              </button>
            ))}
          </div>
          <div className={styles.selection} aria-live="polite">
            {picked.length > 0 ? (
              <>
                <p>
                  {picked.length} {picked.length === 1 ? 'finish' : 'finishes'} added
                </p>
                <Button to={`/quote?design=${picked.join(',')}`} size="small" icon={ArrowRight}>
                  Request a quote with these
                </Button>
              </>
            ) : (
              <p className={styles.hint}>Add finishes to send them with your quote request</p>
            )}
          </div>
        </div>

        <ul role="list" className={styles.grid}>
          {shown.map((d, i) => (
            <li key={d.id} id={d.id} className={styles.item}>
              <button type="button" className={styles.view} onClick={() => setOpen(i)}>
                <span className="visually-hidden">View larger: {d.name}</span>
                {d.photo ? (
                  <Photo
                    slot={d.photo}
                    sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 30vw"
                    alt=""
                    className={styles.photo}
                  />
                ) : (
                  <DesignSwatch kind={d.swatch} group={d.group} />
                )}
                <span className={styles.expand} aria-hidden="true">
                  <Expand size={16} strokeWidth={1.5} />
                </span>
              </button>
              <p className={styles.group}>{groupName[d.group]}</p>
              <h3 className={styles.name}>{d.name}</h3>
              <p className={styles.text}>{d.text}</p>
              {pickButton(d)}
            </li>
          ))}
        </ul>
      </Section>

      <Lightbox
        items={items}
        index={open}
        onIndex={setOpen}
        onClose={() => setOpen(null)}
        label="Design option"
        actions={(it) => pickButton(it, styles.pickInDialog)}
      />

      <QuoteCta
        title="Want to see samples?"
        runOn="We bring door and panel samples to the site survey"
        to={picked.length ? `/quote?design=${picked.join(',')}` : '/quote'}
      />
    </>
  );
}
