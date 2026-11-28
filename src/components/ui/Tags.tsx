import styles from './Tags.module.css';

export function Tags({
  items,
  variant = 'default',
}: {
  items: string[];
  variant?: 'default' | 'skills';
}) {
  return (
    <ul
      className={[styles.tags, variant === 'skills' ? styles.skills : ''].filter(Boolean).join(' ')}
      aria-label="Technologies"
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
