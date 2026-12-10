"use client";

import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
};

function recordClick(linkId: string) {
  const url = `/api/clicks/${encodeURIComponent(linkId)}`;
  // sendBeacon은 페이지를 떠나는 중에도 요청이 끝까지 전송되도록 보장합니다.
  if (navigator.sendBeacon?.(url)) return;
  fetch(url, { method: "POST", keepalive: true }).catch(() => {});
}

export default function LinkCard({ link }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(link.id)}
      onAuxClick={(e) => {
        if (e.button === 1) recordClick(link.id); // 휠 클릭(새 탭 열기)
      }}
      className="block w-full rounded-2xl border-2 border-stone-900 bg-white px-5 py-4 text-center font-semibold text-stone-900 shadow-[0_4px_0_0_#1c1917] transition hover:-translate-y-0.5 hover:bg-emerald-50 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400"
    >
      {link.title}
    </a>
  );
}
