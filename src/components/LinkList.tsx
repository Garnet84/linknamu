"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Props = {
  links: LinkItem[];
};

type Counts = Record<string, number>;

function sendClick(linkId: string) {
  const url = `/api/clicks/${encodeURIComponent(linkId)}`;
  // sendBeacon은 페이지를 떠나는 중에도 요청이 끝까지 전송되도록 보장합니다.
  if (navigator.sendBeacon?.(url)) return;
  fetch(url, { method: "POST", keepalive: true }).catch(() => {});
}

export default function LinkList({ links }: Props) {
  // 서버에서 받은 클릭 수. 받기 전에는 비어 있어서 모든 카드가 0회로 보입니다.
  const [serverCounts, setServerCounts] = useState<Counts>({});
  // 이 화면에서 누른 횟수. 서버 값이 늦게 와도 덮어써지지 않도록 따로 셉니다.
  const [localClicks, setLocalClicks] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();
    // 모든 링크의 클릭 수를 한 번의 요청으로 가져옵니다.
    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Counts>;
      })
      .then(setServerCounts)
      .catch((err) => {
        if (controller.signal.aborted) return;
        console.error("클릭 수를 불러오지 못했습니다:", err);
      });
    return () => controller.abort();
  }, []);

  function handleClick(linkId: string) {
    sendClick(linkId);
    setLocalClicks((prev) => ({ ...prev, [linkId]: (prev[linkId] ?? 0) + 1 }));
  }

  return (
    <ul className="mt-10 flex flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={(serverCounts[link.id] ?? 0) + (localClicks[link.id] ?? 0)}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
