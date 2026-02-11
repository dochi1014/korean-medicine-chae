import Image from "next/image";

const doctors = [
  {
    name: "고지민",
    role: "대표원장",
    specialty: "재활의학과",
    education: "동국대학교 한의과대학 졸업",
    image: "/images/doctor.png",
  },
  {
    name: "전채윤",
    role: "대표원장",
    specialty: "정신의학과",
    education: "동국대학교 의과대학 졸업",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbM6bHukwcV_6QNHJmaqLKB38_98Nn7Q3r4Q&s",
    description: ["별명: 원하늘 닮은꼴", "채채 한의원 이름의 주인공"],
  },
  {
    name: "이현종",
    role: "청소부",
    specialty: "시설 관리",
    education: "채채 한의원 청소 담당",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr6uqBATs4XIDQsziVIxG49epNeGJVtBC1Vg&s",
    description: ["이 한의원에 감명을 받고 스스로 청소부에 지원함."],
  },
];

export function DoctorsSection() {
  return (
    <section id="doctors" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Our Team
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-foreground sm:text-4xl text-balance">
            신뢰할 수 있는 의료진
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            풍부한 임상 경험과 전문성을 갖춘 의료진이 여러분의 건강을 책임집니다
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2 max-w-7xl mx-auto">
          {doctors.map((doctor) => (
            <div
              key={doctor.name}
              className="flex flex-col overflow-hidden rounded-sm border border-border bg-card shadow-sm sm:flex-row"
            >
              <div className="relative h-80 w-full shrink-0 sm:h-auto sm:aspect-[3/4] sm:w-80">
                <Image
                  src={doctor.image || "/placeholder.svg"}
                  alt={`${doctor.name} ${doctor.role}`}
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-serif text-2xl font-bold text-card-foreground">
                    {doctor.name}
                  </h3>
                  <span className="rounded-sm bg-accent/10 px-2.5 py-1 text-sm font-medium text-accent">
                    {doctor.role}
                  </span>
                </div>
                <p className="mt-3 text-base font-medium text-foreground">
                  {doctor.specialty}
                </p>
                <div className="mt-6 space-y-1 border-t border-border pt-6">
                  <p className="text-sm text-muted-foreground">
                    {doctor.education}
                  </p>
                  {"description" in doctor && Array.isArray(doctor.description) && (
                    <div className="mt-3 space-y-1">
                      {doctor.description.map((line, i) => (
                        <p key={i} className="text-sm text-muted-foreground">
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
