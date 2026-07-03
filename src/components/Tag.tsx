type TagProps = {
  children: React.ReactNode;
  variant?: 'default' | 'blue' | 'gold' | 'green';
};

const variantStyles = {
  default: 'bg-[var(--tag-default)] text-[var(--tag-default-text)]',
  blue: 'bg-[var(--tag-blue)] text-[var(--tag-blue-text)]',
  gold: 'bg-[var(--tag-gold)] text-[var(--tag-gold-text)]',
  green: 'bg-[var(--tag-green)] text-[var(--tag-green-text)]',
};

export default function Tag({ children, variant = 'default' }: TagProps) {
  return (
    <span
      className={`inline-block rounded px-2 py-0.5 text-xs ${variantStyles[variant]}`}>
      {children}
    </span>
  );
}
