import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { IMG_HERO } from "@/lib/images";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={IMG_HERO}
          alt="채채 한의원 내부"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/50" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-background/70">
          Traditional Korean Medicine
        </p>
        <h1 className="font-serif text-4xl font-bold leading-tight text-background sm:text-5xl md:text-7xl text-balance">
          전통의 지혜,
          <br />
          현대의 치유
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-background/80 sm:text-lg">
          채채 한의원은 수천 년의 한의학 전통을 현대적 의료 기술과 결합하여,
          <br className="hidden sm:block" />
          환자 한 분 한 분께 최적의 맞춤 치료를 제공합니다.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-6 text-base"
          >
            <a href="#contact">진료 예약하기</a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-background/40 text-background hover:bg-background/10 px-8 py-6 text-base bg-transparent"
          >
            <a href="#about">한의원 알아보기</a>
          </Button>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-background/60 transition-colors hover:text-background animate-bounce"
        aria-label="아래로 스크롤"
      >
        <ArrowDown className="h-6 w-6" />
      </a>
    </section>
  );
}
