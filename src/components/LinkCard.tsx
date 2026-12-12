import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  count: number;
  onClick: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      onAuxClick={(e) => {
        if (e.button === 1) onClick(); // 휠 클릭(새 탭 열기)
      }}
      className="relative block w-full rounded-2xl border-2 border-stone-900 bg-white px-16 py-4 text-center font-semibold text-stone-900 shadow-[0_4px_0_0_#1c1917] transition hover:-translate-y-0.5 hover:bg-emerald-50 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400"
    >
      {link.title}
      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-normal tabular-nums text-stone-500">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
