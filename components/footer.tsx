export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#"
              className="font-serif text-2xl font-bold text-card-foreground"
            >
              채채
            </a>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              전통 한의학의 지혜와 현대 의학의
              <br />
              과학적 접근을 결합한 한의원
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-card-foreground">
              진료 안내
            </h4>
            <ul className="mt-3 flex flex-col gap-2">
              <li>
                <a
                  href="#services"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  침 치료
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  한약 처방
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  추나 요법
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  부항 치료
                </a>
              </li>
              <li>
                <a
                  href="/sasang"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  사상체질 치료
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-card-foreground">
              한의원 안내
            </h4>
            <ul className="mt-3 flex flex-col gap-2">
              <li>
                <a
                  href="#about"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  한의원 소개
                </a>
              </li>
              <li>
                <a
                  href="#doctors"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  의료진 소개
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  환자 후기
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  오시는 길
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-card-foreground">
              운영 시간
            </h4>
            <ul className="mt-3 flex flex-col gap-2">
              <li className="text-sm text-muted-foreground">
                평일 09:00 - 18:30
              </li>
              <li className="text-sm text-muted-foreground">
                토요일 09:00 - 14:00
              </li>
              <li className="text-sm text-muted-foreground">
                일요일 / 공휴일 휴진
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-muted-foreground">
              {'2025 채채 한의원. All rights reserved.'}
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                개인정보처리방침
              </a>
              <a
                href="#"
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                이용약관
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
