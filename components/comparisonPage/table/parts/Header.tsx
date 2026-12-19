interface HeaderProps {
  header: string;
}

export default function Header({ header }: HeaderProps) {
  return (
    <div
      aria-label="Comparison row label"
      className="flex items-center justify-center w-1/6 px-1 bg-[#252525]/50"
    >
      {header}
    </div>
  );
}
