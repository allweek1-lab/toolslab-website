import type { Metadata } from "next";
import { YunseulSajuDocument } from "../document";

export const metadata: Metadata = {
  title: "윤슬: 사주 지원 | ToolsLab",
  description: "윤슬: 사주 앱의 사용 방법과 문의처입니다.",
  alternates: { canonical: "https://toolslab.co.kr/yunseul-saju/support" },
};

const support = {
  "ko": [
    "화면 위에서 ‘나’를 선택한 뒤 양력 생년월일을 입력하세요. iPhone에서는 19900115처럼 여덟 자리로, Android에서는 1990-01-15처럼 입력하세요. 그런 다음 ‘운세 보기’를 누르세요.",
    "1900년 1월 1일부터 오늘까지의 날짜를 입력할 수 있어요. 음력 생일은 먼저 양력으로 바꿔 주세요. 태어난 시각과 장소는 필요 없어요.",
    "‘오늘’에서는 일, 관계, 돈 중 하나를 골라 읽을 수 있어요. ‘신년’에서는 총운, 재물운, 애정운, 건강운, 일과 학업, 인간관계를 볼 수 있어요. 12월에는 다음 해의 신년 운세가 열려요.",
    "신년 풀이 아래의 ‘월별 흐름’을 누르세요. ‘이전 달’과 ‘다음 달’로 입춘(2월 무렵)부터 이듬해 소한(1월 무렵)까지 넘겨 볼 수 있어요. iPhone에서는 위쪽의 절기 이름을 눌러 원하는 달로 바로 이동할 수도 있어요.",
    "풀이 아래의 ‘계산 근거’를 열면 태어난 날을 나타내는 두 글자(일주)를 오늘 또는 해당 연도의 간지와 어떻게 비교했는지 볼 수 있어요. 비교 결과가 같으면 같은 풀이가 나올 수 있어요. 오늘의 운세는 기기의 현지 시각으로 자정에 바뀌어요.",
    "내 생일을 고치려면 내 풀이 아래의 ‘생년월일 변경’을 누르세요. 다른 사람을 추가하거나 삭제하려면 화면 위의 이름을 누르세요.",
    "‘출생일 저장’이 보이는 이전 버전에서는 첫 화면에서 생일을 고치고 저장하세요. 사람을 바꾸려면 ‘조회 대상’을 누르세요. 주제별 풀이와 월별 흐름은 1.1.0부터 볼 수 있어요.",
    "이름과 생일은 기기에만 저장돼요. 내 정보를 포함해 모두 지우려면 iPhone에서는 앱을 삭제하세요. Android에서는 앱 데이터를 지우거나 앱을 삭제하세요.",
    "이 앱은 사주 네 기둥 중 태어난 날의 일주만 사용해요. 풀이는 재미로 읽고 건강이나 금전 등 중요한 결정을 내릴 때는 운세에 의존하지 마세요.",
    "문의할 때는 기기 종류와 문제가 생긴 화면을 알려 주세요. 실제 이름이나 생년월일은 보내지 마세요."
  ],
  "en": [
    "Select “Me” at the top. Enter your birth date using the Gregorian calendar. On iPhone, enter eight digits (19900115). On Android, use hyphens (1990-01-15). Then tap “See my reading.”",
    "You can enter any date from January 1, 1900 through today. Convert a lunar birthday to its Gregorian date first. You don’t need your birth time or birthplace.",
    "Tap “Today” to choose Work, People or Money. Tap the year to choose Overview, Money, Love, Health, Work & study or People. In December, the outlook switches to the coming year.",
    "Open “Monthly outlook” below the yearly reading. Use “Previous” and “Next” to move from Start of Spring in February to Minor Cold the following January. On iPhone, tap the solar term at the top to jump to any month.",
    "Open “How it’s calculated” below the reading. You’ll see how your day pillar, the two characters that represent the day you were born, compares with the day or year you selected. The same pattern can give you the same reading. The date changes at local midnight on your device.",
    "To edit your birth date, tap “Change birth date” below your own reading. Tap the name at the top to add or remove someone.",
    "If you see “Save birth date,” you’re using an earlier version. Edit and save the date on the first screen. Tap “Subject” to switch people. Topic choices and monthly readings are available from version 1.1.0.",
    "Names and birth dates stay on your device. To remove all profiles, including yours, delete the app on iPhone. On Android, clear the app’s data or uninstall it.",
    "The app uses only the day pillar of the four pillars in a birth chart. Readings are for entertainment. Don’t rely on them for medical, financial or other important decisions.",
    "When you contact us, please tell us which device and screen you were using. Leave out real names and birth dates."
  ]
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
