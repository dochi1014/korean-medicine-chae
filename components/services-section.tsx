"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  IMG_ACUPUNCTURE,
  IMG_HERBAL,
  IMG_CUPPING,
  IMG_CHUNA,
  IMG_MOXIBUSTION,
} from "@/lib/images";

const services = [
  {
    id: "acupuncture",
    title: "침 치료",
    subtitle: "Acupuncture",
    description:
      "경락의 흐름을 조절하여 통증을 완화하고 몸의 자연 치유력을 활성화하는 전통 침술 ���료입니다. 숙련된 의료진이 정확한 혈자리에 시술하여 최적의 치료 효과를 이끌어냅니다.",
    image: IMG_ACUPUNCTURE,
  },
  {
    id: "herbal",
    title: "한약 처방",
    subtitle: "Herbal Medicine",
    description:
      "환자의 체질과 증상을 종합적으로 분석하여 최적의 한약을 처방합니다. 엄선된 약재만을 사용하며, 현대적 제조 환경에서 위생적으로 조제됩니다.",
    image: IMG_HERBAL,
  },
  {
    id: "cupping",
    title: "부항 치료",
    subtitle: "Cupping Therapy",
    description:
      "혈액 순환을 촉진하고 체내 독소 배출을 돕는 전통 부항 치료입니다. 근육 긴장 완화와 면역력 증진에 효과적이며, 피로 회복에도 도움을 줍니다.",
    image: IMG_CUPPING,
  },
  {
    id: "chuna",
    title: "추나 요법",
    subtitle: "Chuna Manual Therapy",
    description:
      "근골격계 질환의 근본적 치료를 위한 한의학적 수기 요법입니다. 척추와 관절의 불균형을 바로잡아 통증을 해소하고, 올바른 자세를 회복시킵니다.",
    image: IMG_CHUNA,
  },
  {
    id: "moxibustion",
    title: "뜸 치료",
    subtitle: "Moxibustion",
    description:
      "쑥을 이용하여 경혈을 자극하는 온열 치료법입니다. 냉증 개선, 소화기 질환 치료, 면역력 강화 등에 탁월한 효과가 있으며 체내 양기를 보충합니다.",
    image: IMG_MOXIBUSTION,
  },
];

export function ServicesSection() {
  const [activeService, setActiveService] = useState(services[0]);

  return (
    <section id="services" className="bg-card py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Our Services
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-card-foreground sm:text-4xl text-balance">
            정성을 담은 진료 서비스
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            한의학의 다양한 치료법을 통해 환자분의 건강을 회복시켜 드립니다
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src={activeService.image || "/placeholder.svg"}
              alt={activeService.title}
              fill
              className="object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-foreground/20" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="text-sm uppercase tracking-widest text-background/70">
                {activeService.subtitle}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-background">
                {activeService.title}
              </h3>
            </div>
          </div>

          <div className="flex flex-col">
            {services.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveService(service)}
                className={`group flex items-center justify-between border-b border-border px-2 py-5 text-left transition-all ${
                  activeService.id === service.id
                    ? "bg-secondary/50"
                    : "hover:bg-secondary/30"
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3
                      className={`text-lg font-semibold transition-colors ${
                        activeService.id === service.id
                          ? "text-foreground"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {service.subtitle}
                    </span>
                  </div>
                  {activeService.id === service.id && (
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  )}
                </div>
                <ArrowRight
                  className={`h-5 w-5 shrink-0 transition-all ${
                    activeService.id === service.id
                      ? "text-accent translate-x-1"
                      : "text-muted-foreground/40 group-hover:text-muted-foreground"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
