import type { Metadata } from "next";
import { support } from "../content";
import { YunseulSajuDocument } from "../document";

export const metadata: Metadata = {
  title: "윤슬: 사주 지원 | ToolsLab",
  description: "윤슬: 사주 앱의 사용 방법과 문의처입니다.",
  alternates: { canonical: "https://toolslab.co.kr/yunseul-saju/support" },
};

export default function YunseulSajuSupportPage() {
  return (
    <YunseulSajuDocument
      eyebrow="SUPPORT"
      product="윤슬: 사주"
      title="윤슬: 사주 지원"
      subtitle="Yunseul: Four Pillars Support"
      content={support}
    />
  );
}
