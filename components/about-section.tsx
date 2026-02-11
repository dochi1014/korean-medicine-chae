import Image from "next/image";
import { IMG_CLINIC } from "@/lib/images";

const values = [
  {
    number: "01",
    title: "정성을 담은 진료",
    description:
      "환자의 이야기에 귀 기울이며, 체질과 증상에 맞는 맞춤 치료 계획을 세웁니다.",
  },
  {
    number: "02",
    title: "전통과 현대의 융합",
    description:
      "한의학의 오랜 지혜와 현대 의료 기기의 정밀함을 함께 활용합니다.",
  },
  {
    number: "03",
    title: "근본 치료 지향",
    description:
      "증상 완화를 넘어 질병의 근본 원인을 찾아 건강한 삶을 되찾아 드립니다.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              About Us
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground sm:text-4xl text-balance">
              30년 전통의 한의학,
              <br />
              믿음으로 이어온 치료
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              채채 한의원은 1995년 개원 이래, 한의학의 본질에 충실하면서도
              끊임없이 발전하는 의료 서비스를 제공해왔습니다. 환자 중심의
              진료 철학을 바탕으로 한 분 한 분의 건강을 소중히 돌봅니다.
            </p>

            <div className="mt-10 flex flex-col gap-8">
              {values.map((value) => (
                <div key={value.number} className="flex gap-5">
                  <span className="font-serif text-3xl font-bold text-accent/30">
                    {value.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {value.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src={IMG_CLINIC}
                alt="채채 한의원 외관"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-sm border border-border bg-card p-6 shadow-lg lg:block">
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="font-serif text-3xl font-bold text-accent">30</p>
                  <p className="mt-1 text-xs text-muted-foreground">년 전통</p>
                </div>
                <div className="h-12 w-px bg-border" />
                <div className="text-center">
                  <p className="font-serif text-3xl font-bold text-accent">5만+</p>
                  <p className="mt-1 text-xs text-muted-foreground">누적 환자</p>
                </div>
                <div className="h-12 w-px bg-border" />
                <div className="text-center">
                  <p className="font-serif text-3xl font-bold text-accent">98%</p>
                  <p className="mt-1 text-xs text-muted-foreground">만족도</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
