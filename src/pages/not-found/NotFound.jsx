import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Button from '../../components/ui/Button.jsx';
import TextLink from '../../components/ui/TextLink.jsx';
import { navFloors } from '../../config/floors.js';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found"
        description="This page does not exist on the Lakshmi Lifts website."
        noindex
      />
      <PageHead
        title="This floor isn’t in the building"
        lead="The page you asked for has moved or never existed. Pick a floor from the directory instead."
      />
      <div className={`wrap ${styles.body}`}>
        <ul role="list" className={styles.directory}>
          {[...navFloors].reverse().map((f) => (
            <li key={f.id}>
              <TextLink to={f.path}>
                {f.code} {f.label}
              </TextLink>
            </li>
          ))}
        </ul>
        <Button to="/">Back to the lobby</Button>
      </div>
    </>
  );
}
