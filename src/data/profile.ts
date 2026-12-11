export type LinkItem = {
  /** 클릭 수 집계 시 링크를 구분하는 고유 ID */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로. 비워 두면 이름 첫 글자로 아바타를 표시합니다. */
  image?: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "최개발",
  bio: "풀스택 개발자 : 요즘은 ai 개발에 관심이 많아요",
  image: "/profile.jpg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com" },
    { id: "blog", title: "블로그", url: "https://velog.io" },
    { id: "instagram", title: "Instagram", url: "https://instagram.com" },
    { id: "youtube", title: "YouTube", url: "https://youtube.com" },
  ],
};
