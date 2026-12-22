import type { Metadata } from "next";
import { androidPrivacy } from "../../content";
import { YunseulSajuDocument } from "../../document";

export const metadata: Metadata = {
  title: "윤슬: 사주 개인정보처리방침 (Android) | ToolsLab",
  description: "윤슬: 사주 Android 앱의 기기 내 정보 보관과 삭제 안내입니다.",
  alternates: { canonical: "https://toolslab.co.kr/yunseul-saju/android/privacy" },
};

export default function YunseulSajuAndroidPrivacyPage() {
  return (
    <YunseulSajuDocument
      eyebrow="PRIVACY POLICY"
      product="윤슬: 사주 · Android"
      title="윤슬: 사주 개인정보처리방침"
      subtitle="Yunseul: Four Pillars Privacy Policy (Android)"
      effective
      content={androidPrivacy}
    />
  );
}
