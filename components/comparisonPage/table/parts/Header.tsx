interface HeaderProps {
  header: string;
  even: boolean;
}

export default function Header({ header, even }: HeaderProps) {
  return (
    <div
      aria-label="Comparison row label"
      className={`flex items-center justify-center w-1/4 px-1 ${even ? "bg-[#252525]/50" : "bg-[#353535]/50"}`}
    >
      {header}
    </div>
  );
}
