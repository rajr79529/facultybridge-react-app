type AvatarProps = {
  initials: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  online?: boolean;
  className?: string;
};

export function Avatar({ initials, size = 'md', online, className = '' }: AvatarProps) {
  return (
    <span className={`avatar avatar-${size} ${className}`} aria-label={initials}>
      {initials}
      {online ? <span className="presence-dot" aria-label="Online" /> : null}
    </span>
  );
}
