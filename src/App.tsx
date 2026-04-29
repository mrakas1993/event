import { useState } from "react";

const meetingText =
  "02 мая 2026 в 20:15 встречаемся на остановке «Цирк». Если понадобится — я пришлю скрин, чтобы тебе было удобно сориентироваться ❤️";

const mapQuery = encodeURIComponent("остановка Цирк Гомель");
const yandexMapUrl = `https://yandex.by/maps/?text=${mapQuery}`;
const googleMapUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

const details = [
  {
    icon: "📅",
    label: "Дата",
    value: "02 мая 2026",
  },
  {
    icon: "🕗",
    label: "Время",
    value: "20:15",
  },
  {
    icon: "📍",
    label: "Место встречи",
    value: "Остановка «Цирк»",
  },
  {
    icon: "💌",
    label: "Для тебя",
    value: "Спокойный вечер вдвоём",
  },
];

const steps = [
  {
    step: "01",
    title: "Встречаемся у остановки",
    text: "Я буду ждать тебя 02 мая 2026 в 20:15 у остановки «Цирк», чтобы сразу встретить с улыбкой.",
  },
  {
    step: "02",
    title: "Сориентирую по месту",
    text: "Если что, я пришлю скрин или подскажу ещё точнее, чтобы тебе было максимально удобно.",
  },
  {
    step: "03",
    title: "И просто побудем вдвоём",
    text: "Хочу украсть у вечера немного времени только для нас: прогулка, разговоры и хорошее настроение.",
  },
];

type InfoCardProps = {
  icon: string;
  label: string;
  value: string;
};

function InfoCard({ icon, label, value }: InfoCardProps) {
  return (
    <div className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-lg shadow-rose-100/70 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-100 via-pink-100 to-orange-100 text-2xl shadow-inner">
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="text-lg font-semibold text-slate-900">{value}</p>
        </div>
      </div>
    </div>
  );
}

type StepCardProps = {
  step: string;
  title: string;
  text: string;
};

function StepCard({ step, title, text }: StepCardProps) {
  return (
    <div className="rounded-3xl border border-rose-100 bg-white/80 p-5 shadow-md shadow-rose-100/60 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold tracking-[0.2em] text-white">
          {step}
        </div>
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-600">{text}</p>
    </div>
  );
}

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(meetingText);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = meetingText;
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-rose-50 via-white to-fuchsia-50 text-slate-900">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="float-slow absolute -left-20 top-0 h-72 w-72 rounded-full bg-rose-200/55 blur-3xl" />
        <div className="float-mid absolute right-0 top-20 h-80 w-80 rounded-full bg-fuchsia-200/40 blur-3xl" />
        <div className="glow-pulse absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-amber-100/70 blur-3xl" />
        <div className="float-slow absolute left-[10%] top-28 text-3xl text-rose-300/70">❤</div>
        <div className="float-mid absolute right-[14%] top-40 text-2xl text-fuchsia-300/70">✦</div>
        <div className="glow-pulse absolute bottom-28 right-[18%] text-3xl text-amber-300/70">❤</div>
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-[1440px] items-center px-6 py-10 sm:px-10 lg:px-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)]">
          <section className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-rose-200/70 bg-white/70 px-4 py-2 text-sm font-medium text-rose-500 shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              Личное приглашение только для тебя
            </div>

            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-rose-400">
                Вечер для нас двоих
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl xl:text-6xl">
                Я хочу позвать тебя
                <span className="block bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                  на свидание
                </span>
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                02 мая 2026 давай встретимся вечером, выдохнем от всех дел и подарим этот кусочек
                дня только друг другу. Очень хочу увидеть твою улыбку и провести с тобой красивый
                вечер.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {details.map((item) => (
                <InfoCard key={item.label} icon={item.icon} label={item.label} value={item.value} />
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setAccepted(true)}
                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-black"
              >
                {accepted ? "Ты уже сделала этот вечер лучше 💖" : "Да, я приду"}
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center rounded-full border border-rose-200 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-300 hover:bg-white"
              >
                {copied ? "Детали скопированы" : "Скопировать детали"}
              </button>

              <a
                href={yandexMapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-transparent bg-gradient-to-r from-rose-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-200 transition-all duration-300 hover:-translate-y-0.5"
              >
                Открыть карту
              </a>
            </div>

            <div className="rounded-[32px] border border-white/70 bg-white/75 p-6 shadow-xl shadow-rose-100/70 backdrop-blur-sm sm:p-7">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-rose-400">
                Сообщение для тебя
              </p>
              <p className="mt-4 text-xl font-medium leading-9 text-slate-800 sm:text-2xl">
                {accepted
                  ? "Тогда договорились: 02 мая 2026 в 20:15 у остановки «Цирк». Я буду ждать тебя и заранее радоваться этому вечеру."
                  : "02 мая 2026 в 20:15 встречаемся у остановки «Цирк». Если понадобится — я пришлю скрин, чтобы ты без спешки и точно нашла нужное место."}
              </p>
              <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-500">
                <span className="rounded-full bg-rose-50 px-4 py-2">💗 романтичное настроение</span>
                <span className="rounded-full bg-fuchsia-50 px-4 py-2">📍 понятный ориентир</span>
                <span className="rounded-full bg-orange-50 px-4 py-2">✨ вечер только для нас</span>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {steps.map((item) => (
                <StepCard key={item.step} step={item.step} title={item.title} text={item.text} />
              ))}
            </div>
          </section>

          <section>
            <div className="relative overflow-hidden rounded-[36px] border border-white/70 bg-white/75 p-5 shadow-2xl shadow-rose-100/80 backdrop-blur-sm sm:p-6">
              <div className="absolute right-5 top-5 rounded-full border border-rose-200 bg-white/90 px-4 py-2 text-sm font-semibold text-rose-500 shadow-sm">
                02 мая • 20:15
              </div>

              <div className="rounded-[30px] border border-rose-100 bg-gradient-to-br from-white via-rose-50/70 to-fuchsia-50/70 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-400">
                  Точка встречи
                </p>
                <p className="mt-3 text-sm font-medium text-slate-500">02 мая 2026 • суббота</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-900">Остановка «Цирк»</h2>
                <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">
                  Сделал для тебя удобный визуальный ориентир. Даже если захочешь перепроверить
                  место, я без проблем отправлю ещё и скрин отдельно.
                </p>

                <div className="mt-6 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-inner shadow-slate-100">
                  <svg viewBox="0 0 760 520" className="block w-full" aria-label="Схема встречи у остановки Цирк">
                    <defs>
                      <marker
                        id="arrowhead"
                        markerWidth="12"
                        markerHeight="12"
                        refX="8"
                        refY="6"
                        orient="auto"
                      >
                        <path d="M0,0 L12,6 L0,12 z" fill="#ef4444" />
                      </marker>
                    </defs>

                    <rect width="760" height="520" fill="#eef3f6" />
                    <rect x="420" y="36" width="290" height="430" rx="30" fill="#d5efbf" />
                    <rect x="44" y="104" width="212" height="142" rx="20" fill="#d8cfc3" />
                    <rect x="72" y="292" width="266" height="164" rx="22" fill="#ddd5cb" />
                    <rect x="560" y="64" width="118" height="150" rx="20" fill="#ddd5cb" />
                    <rect x="622" y="250" width="96" height="130" rx="18" fill="#ddd5cb" />
                    <rect x="300" y="0" width="104" height="520" fill="#8d97a5" />
                    <path d="M0 80H340V144H0Z" fill="#9aa4b0" />
                    <path d="M388 112H760V162H388Z" fill="#a6aeba" />
                    <path d="M676 118H724V470H676Z" fill="#a6aeba" />
                    <path d="M432 108C500 150 544 168 620 198" stroke="#f6fbef" strokeWidth="11" fill="none" strokeLinecap="round" />
                    <path d="M540 96C576 168 592 224 622 366" stroke="#f6fbef" strokeWidth="11" fill="none" strokeLinecap="round" />
                    <path d="M472 368C520 316 548 284 610 236" stroke="#f6fbef" strokeWidth="11" fill="none" strokeLinecap="round" />
                    <path d="M454 224C506 252 542 286 582 350" stroke="#f6fbef" strokeWidth="11" fill="none" strokeLinecap="round" />
                    <line x1="300" y1="0" x2="404" y2="520" stroke="#cbd5e1" strokeWidth="4" opacity="0.6" />
                    <line x1="340" y1="0" x2="444" y2="520" stroke="#cbd5e1" strokeWidth="4" opacity="0.5" />
                    <rect x="376" y="190" width="54" height="66" rx="18" fill="#3b82f6" />
                    <rect x="389" y="204" width="28" height="18" rx="5" fill="white" />
                    <circle cx="395" cy="230" r="4" fill="white" />
                    <circle cx="411" cy="230" r="4" fill="white" />
                    <circle cx="392" cy="244" r="4.5" fill="#1d4ed8" />
                    <circle cx="414" cy="244" r="4.5" fill="#1d4ed8" />
                    <circle cx="445" cy="214" r="16" fill="#2563eb" opacity="0.16" />
                    <circle cx="445" cy="214" r="11" fill="#2563eb" />
                    <path d="M445 205.5C441.7 205.5 439 208.2 439 211.5C439 216.2 445 222.5 445 222.5C445 222.5 451 216.2 451 211.5C451 208.2 448.3 205.5 445 205.5Z" fill="white" />
                    <rect x="412" y="258" width="122" height="40" rx="20" fill="white" opacity="0.96" />
                    <text x="473" y="283" textAnchor="middle" fontSize="24" fontWeight="700" fill="#0f172a">
                      Цирк
                    </text>
                    <line
                      x1="598"
                      y1="158"
                      x2="500"
                      y2="188"
                      stroke="#ef4444"
                      strokeWidth="7"
                      strokeLinecap="round"
                      markerEnd="url(#arrowhead)"
                    />
                    <text x="597" y="144" fontSize="18" fontWeight="600" fill="#ef4444">
                      вот здесь
                    </text>
                    <rect x="444" y="412" width="220" height="42" rx="21" fill="white" opacity="0.92" />
                    <text x="554" y="438" textAnchor="middle" fontSize="19" fontWeight="600" fill="#334155">
                      парк и удобный ориентир
                    </text>
                  </svg>
                </div>

                <div className="mt-5 grid gap-3 2xl:grid-cols-2">
                  <div className="rounded-3xl border border-rose-100 bg-white/80 p-4 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">Ориентир</p>
                    <p className="mt-2 text-base font-semibold text-slate-900">
                      У остановки «Цирк», рядом с точкой, которую я отметил.
                    </p>
                  </div>
                  <div className="rounded-3xl border border-rose-100 bg-white/80 p-4 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">Если удобнее</p>
                    <p className="mt-2 text-base font-semibold text-slate-900">
                      Могу ещё отдельно прислать скрин, чтобы тебе совсем не пришлось искать.
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={googleMapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Google Maps
                  </a>
                  <a
                    href={yandexMapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Яндекс Карты
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
