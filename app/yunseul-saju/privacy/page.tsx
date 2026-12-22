import type { Metadata } from "next";
import { iosPrivacy } from "../content";
import { YunseulSajuDocument } from "../document";

export const metadata: Metadata = {
  title: "윤슬: 사주 개인정보처리방침 (iPhone) | ToolsLab",
  description: "윤슬: 사주 iPhone 앱의 기기 내 정보 보관과 삭제 안내입니다.",
  alternates: { canonical: "https://toolslab.co.kr/yunseul-saju/privacy" },
};

export default function YunseulSajuPrivacyPage() {
  return (
    <YunseulSajuDocument
      eyebrow="PRIVACY POLICY"
      product="윤슬: 사주 · iPhone"
      title="윤슬: 사주 개인정보처리방침"
      subtitle="Yunseul: Four Pillars Privacy Policy (iPhone)"
      effective
      content={iosPrivacy}
    />
  );
}
