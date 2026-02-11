import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const hours = [
  { day: "평일", time: "09:00 - 18:30" },
  { day: "토요일", time: "09:00 - 14:00" },
  { day: "일요일 / 공휴일", time: "휴진" },
  { day: "점심시간", time: "12:30 - 14:00" },
];

const contactInfo = [
  {
    icon: MapPin,
    label: "주소",
    value: "서울특별시 강남구 테헤란로 123, 수인빌딩 3층",
  },
  {
    icon: Phone,
    label: "전화",
    value: "010-4993-5562",
    href: "tel:010-4993-5562",
  },
  {
    icon: Mail,
    label: "이메일",
    value: "contact@suindang.kr",
    href: "mailto:contact@suindang.kr",
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Contact
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-foreground sm:text-4xl text-balance">
            오시는 길
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            언제든 편하게 문의하세요. 친절하게 안내해 드리겠습니다.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="aspect-[16/10] overflow-hidden rounded-sm bg-secondary">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3165.3!2d127.03!3d37.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDMwJzAwLjAiTiAxMjfCsDAxJzQ4LjAiRQ!5e0!3m2!1sko!2skr!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="채채 한의원 위치"
                className="h-full w-full"
              />
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-2">
            <div>
              <h3 className="font-serif text-xl font-bold text-foreground">
                연락처 정보
              </h3>
              <div className="mt-4 flex flex-col gap-4">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-accent/10">
                      <info.icon className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {info.label}
                      </p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-sm font-medium text-foreground transition-colors hover:text-accent"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-foreground">
                          {info.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-serif text-xl font-bold text-foreground">
                <Clock className="h-5 w-5 text-accent" />
                진료 시간
              </h3>
              <div className="mt-4 overflow-hidden rounded-sm border border-border">
                {hours.map((hour, index) => (
                  <div
                    key={hour.day}
                    className={`flex items-center justify-between px-4 py-3 ${
                      index !== hours.length - 1
                        ? "border-b border-border"
                        : ""
                    } ${hour.time === "휴진" ? "bg-secondary/50" : ""}`}
                  >
                    <span className="text-sm font-medium text-foreground">
                      {hour.day}
                    </span>
                    <span
                      className={`text-sm ${
                        hour.time === "휴진"
                          ? "text-muted-foreground"
                          : "font-medium text-foreground"
                      }`}
                    >
                      {hour.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Button
              asChild
              size="lg"
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <a href="tel:010-4993-5562">
                <Phone className="mr-2 h-4 w-4" />
                전화 예약하기
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
