import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "사상체질 치료 | 채채 한의원",
  description:
    "사상의학에 기반한 체질별 맞춤 치료. 태양인, 소양인, 태음인, 소음인 네 가지 체질을 진단하고 최적의 한의학 치료를 제공합니다.",
};

export default function SasangPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-20">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="mb-8 -ml-2 text-muted-foreground hover:text-foreground"
          >
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              메인으로
            </Link>
          </Button>

          <h1 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
            사상체질 치료
          </h1>
          <p className="mt-2 text-sm font-medium uppercase tracking-widest text-accent">
            Sasang Constitutional Medicine
          </p>

          <div className="mt-10 space-y-8 text-base leading-relaxed text-muted-foreground">
            <section>
              <h2 className="mb-3 font-serif text-xl font-semibold text-foreground">
                사상의학이란
              </h2>
              <p>
                사상의학(四象醫學)은 조선 후기 동무 이제마(李濟馬) 선생이 정리한
                한의학 이론으로, 사람의 체질을 네 가지 유형으로 나누어 진단하고
                치료합니다. 네 가지 체질은 <strong className="text-foreground">태양인(太陽人)</strong>,{" "}
                <strong className="text-foreground">소양인(少陽人)</strong>,{" "}
                <strong className="text-foreground">태음인(太陰人)</strong>,{" "}
                <strong className="text-foreground">소음인(少陰人)</strong>이며,
                각 체질마다 강약이 다른 장부와 성향에 맞는 생활·식이·한약 처방을
                제안합니다.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-serif text-xl font-semibold text-foreground">
                네 가지 체질의 특징
              </h2>
              <ul className="space-y-4">
                <li>
                  <strong className="text-foreground">태양인</strong>: 폐가 크고
                  간이 작다는 가설 하에, 상체와 의지가 발달하고 감정 기복이
                  있을 수 있음. 적절한 이완과 보양이 중요.
                </li>
                <li>
                  <strong className="text-foreground">소양인</strong>: 비장이
                  크고 신장이 작다는 가설. 소화가 좋고 활동적이나, 과로와
                  신경 쓸 때 증상이 잘 나타날 수 있음.
                </li>
                <li>
                  <strong className="text-foreground">태음인</strong>: 간이 크고
                  폐가 작다는 가설. 체격이 좋고 힘이 있으나, 소화기·순환 쪽
                  관리가 필요.
                </li>
                <li>
                  <strong className="text-foreground">소음인</strong>: 신장이
                  크고 비장이 작다는 가설. 차분하고 인내심이 있으나, 허약해지기
                  쉬우므로 보익이 중요.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 font-serif text-xl font-semibold text-foreground">
                채채 한의원의 사상체질 치료
              </h2>
              <p>
                채채 한의원에서는 사상의학에 따른 체질 감별을 바탕으로, 한약
                처방·침·뜸·추나 등과 연계한 맞춤 치료를 진행합니다. 체질에 맞지
                않는 음식이나 생활 습관을 조정하고, 체질에 맞는 운동과 휴식
                방법을 안내해 드립니다. 사상체질 치료에 관심이 있으시면
                진료 예약 시 말씀해 주시면 됩니다.
              </p>
            </section>
          </div>

          <div className="mt-12">
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/#contact">진료 예약 문의하기</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
