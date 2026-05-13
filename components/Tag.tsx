type TagProps = {
  children: React.ReactNode;
};

export function Tag({ children }: TagProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-ink/70">
      {children}
    </span>
  );
}
