import { Star } from "lucide-react";

const testimonials = [
  {
    name: "김○○",
    age: "42세",
    treatment: "추나 요법",
    content:
      "오랫동안 고생하던 허리 통증이 추나 요법 치료 후 놀라울 정도로 개선되었습니다. 원장님께서 꼼꼼하게 진찰해주시고, 치료 과정을 자세히 설명해주셔서 믿음이 갔습니다.",
    rating: 5,
  },
  {
    name: "박○○",
    age: "35세",
    treatment: "한약 처방",
    content:
      "만성 피로와 소화 불량으로 고생하다가 채채 한의원을 찾았습니다. 체질에 맞는 한약을 처방받은 후 3주 만에 확실한 변화를 느꼈습니다. 지금은 아침마다 개운하게 일어납니다.",
    rating: 5,
  },
  {
    name: "이○○",
    age: "58세",
    treatment: "침 치료",
    content:
      "어깨 통증으로 팔을 올리기도 힘들었는데, 몇 차례 침 치료를 받고 나니 통증이 크게 줄어들었습니다. 정성스러운 진료에 항상 감사드립니다.",
    rating: 5,
  },
  {
    name: "최○○",
    age: "29세",
    treatment: "여성 질환",
    content:
      "생리통이 심해서 매달 고생했는데 한약 치료와 침 치료를 병행하면서 확연히 좋아졌어요. 친절하고 세심하게 진료해주셔서 정말 감사합니다.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-card py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Testimonials
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-card-foreground sm:text-4xl text-balance">
            환자분들의 소중한 후기
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            채채 한의원을 찾아주신 환자분들의 치료 경험을 나눕니다
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-sm border border-border bg-background p-8 transition-shadow hover:shadow-md"
            >
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-accent text-accent"
                  />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {`"${testimonial.content}"`}
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                  <span className="font-serif text-sm font-bold text-secondary-foreground">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.name}
                    <span className="ml-2 font-normal text-muted-foreground">
                      {testimonial.age}
                    </span>
                  </p>
                  <p className="text-xs text-accent">{testimonial.treatment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
