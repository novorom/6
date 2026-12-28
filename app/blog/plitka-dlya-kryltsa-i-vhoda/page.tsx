import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

const SITE_URL = "https://cersanit-spb.ru"

export const metadata: Metadata = {
  title: "Плитка для крыльца и входной группы: надёжность в любую погоду | Дом Плитки СПб",
  description: "Выбираем плитку для входа в дом в Санкт-Петербурге. Морозоустойчивая уличная плитка на крыльцо от Cersanit – защита от влаги и скольжения.",
  alternates: { canonical: `${SITE_URL}/blog/plitka-dlya-kryltsa-i-vhoda` },
  openGraph: { title: "Плитка для крыльца и входной группы: надёжность в любую погоду | Дом Плитки СПб", url: `${SITE_URL}/blog/plitka-dlya-kryltsa-i-vhoda`, siteName: "Дом Плитки CERSANIT", locale: "ru_RU", type: "article" },
}

export default function Article() {
  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: "Плитка для крыльца и входной группы: надёжность в любую погоду",
        publisher: { "@type": "Organization", name: "Дом Плитки CERSANIT", url: SITE_URL },
        mainEntityOfPage: `${SITE_URL}/blog/plitka-dlya-kryltsa-i-vhoda`,
        datePublished: "2026-12-28",
        author: { "@type": "Organization", name: "Дом Плитки CERSANIT" },
      }) }} />
      <article className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="text-3xl font-bold mb-6">Плитка для крыльца и входной группы: надёжность в любую погоду</h1>
        
        <div className="prose prose-lg max-w-none mb-8 text-gray-700">
          <p className="text-lg mb-6">
            Крыльцо и входная группа – первое, что видят гости, приходя в ваш дом. Это не только лицо дома, но и его защита от влаги, грязи и непогоды. Выбор правильной плитки для этих зон в условиях санкт-петербургского климата – задача, требующая ответственного подхода. В статье расскажем, почему качественная уличная плитка так важна и как выбрать оптимальный вариант для вашего жилья.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Почему плитка для крыльца требует особого внимания</h2>
          <p className="mb-6">
            Входная группа дома подвергается постоянным испытаниям: осадки, перепады температур, морозы, талая вода со льдом – всё это воздействует на напольное покрытие круглый год. В Санкт-Петербурге, где зимы холодные и влажные, обычная керамическая плитка может потрескаться за несколько лет. Правильно выбранная плитка для входа в дом обеспечивает безопасность жильцов, предотвращает скольжение и продлевает срок эксплуатации.
          </p>
          <p className="mb-6">
            Плитка для крыльца должна обладать высокой морозоустойчивостью – минимум F150 (выдерживает 150 циклов замораживания-оттаивания). Кроме того, важны влагопоглощение не более 3%, противоскользящее покрытие и устойчивость к истиранию. Компания Cersanit, официальный дилер которой работает на Янино в Санкт-Петербурге, предлагает именно такие решения.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Материалы и технические характеристики</h2>
          <p className="mb-6">
            Уличная плитка крыльцо должна изготавливаться из прочных материалов. Лучший вариант – плитка из полнотелого фарфора (керамогранит) толщиной 10-14 мм. Такой материал не впитывает влагу, стоек к морозам и механическим повреждениям. Обычная глазурованная плитка менее надёжна для уличного использования.
          </p>
          <p className="mb-6">
            При выборе обратите внимание на маркировку. Обозначение AA или A означает высокую противоскользящую способность, что критично для безопасности. Коэффициент трения должен быть не менее 0,55. Толщина и вес материала указывают на его прочность и долговечность. Плитка от Cersanit пройдёт все необходимые испытания и получит сертификаты соответствия российским стандартам.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Рекомендации по укладке в северном климате</h2>
          <p className="mb-6">
            Правильная укладка плитки на крыльцо не менее важна, чем выбор самого материала. В Санкт-Петербурге необходимо предусмотреть уклон 3-5 градусов для стока воды, исключающий скопление влаги и образование льда. Плитка вход в дом должна укладываться на специальный морозостойкий клей и затираться морозостойкой затиркой.
          </p>
          <p className="mb-6">
            Регулярное обслуживание продлит жизнь покрытия: своевременное удаление снега и льда, очистка от наледи специальными средствами, избегание использования острых инструментов. При правильной укладке и уходе плитка от Cersanit служит 15-20 лет и более, обеспечивая надёжную защиту входной группы от воздействия суровой петербургской погоды.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Дизайнерские решения для входной группы</h2>
          <p className="mb-6">
            Крыльцо и входная группа – это не только функциональные элементы, но и декоративная часть фасада дома. Современные коллекции Cersanit предлагают разнообразие цветов, фактур и размеров. Для классических домов подойдут натуральные оттенки камня, для современных зданий – контрастные цвета и геометрические узоры.
          </p>
          <p className="mb-6">
            Комбинирование плиток разных размеров и цветов позволяет создать уникальный дизайн. Например, основное покрытие может быть выполнено в одном цвете, а бордюры и углы подчеркнуты контрастной плиткой. При выборе учитывайте стиль архитектуры дома и окружающий пейзаж. Менеджеры нашего магазина в Санкт-Петербурге помогут подобрать оптимальный вариант, который сочетает практичность и эстетику.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Где купить качественную плитку для крыльца в СПб</h2>
          <p className="mb-6">
            Выбирайте продавца, который предоставляет консультацию и гарантию на товар. Компания «Дом Плитки CERSANIT» – официальный дилер бренда в Санкт-Петербурге и на Янино. Мы предлагаем широкий ассортимент плитки для входа в дом, отвечающей самым строгим требованиям к климатическим условиям северо-запада России.
          </p>
          <p className="mb-6">
            У нас вы найдёте всё необходимое: плитку, клей, затирку, материалы для гидроизоляции. Наши специалисты помогут выбрать оптимальный вариант, учитывая особенности вашего дома, бюджет и дизайнерские предпочтения. Мы гарантируем качество продукции и справедливые цены. Посетите наш магазин в Санкт-Петербурге или свяжитесь с нами по телефону, чтобы получить подробную консультацию по выбору плитки для крыльца и входной группы.
          </p>
        </div>
                    <section className="mt-8">
                <h3 className="text-base font-semibold text-foreground mb-4">Товары из этой статьи</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  <Link href="/catalog/keramogranit-tiffany-belyy-42x42" className="group flex flex-col bg-card rounded-xl border border-border overflow-hidden hover:shadow-md hover:border-primary/30 transition-all"><div className="aspect-square bg-muted" /><div className="p-3"><span className="text-xs text-muted-foreground line-clamp-2">Керамогранит Tiffany белый 42x42</span><span className="mt-2 block text-base font-bold text-foreground">1370 ₽/м²</span></div></Link>
                  <Link href="/catalog/keramogranit-northwood-bezhevyy-18x60" className="group flex flex-col bg-card rounded-xl border border-border overflow-hidden hover:shadow-md hover:border-primary/30 transition-all"><div className="aspect-square bg-muted" /><div className="p-3"><span className="text-xs text-muted-foreground line-clamp-2">Керамогранит Northwood бежевый 18x60</span><span className="mt-2 block text-base font-bold text-foreground">1098 ₽/м²</span></div></Link>
                  <Link href="/catalog/keramogranit-blend-seryy-60x60" className="group flex flex-col bg-card rounded-xl border border-border overflow-hidden hover:shadow-md hover:border-primary/30 transition-all"><div className="aspect-square bg-muted" /><div className="p-3"><span className="text-xs text-muted-foreground line-clamp-2">Керамогранит Blend серый 60x60</span><span className="mt-2 block text-base font-bold text-foreground">1820 ₽/м²</span></div></Link>
                </div>
                <Link href="/catalog" className="mt-4 inline-flex items-center text-sm text-primary hover:underline font-medium">Весь каталог →</Link>
              </section>
                  <div className="mt-6 p-5 rounded-xl bg-muted/30 border border-border">
            <p className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">По теме</p>
            <div className="flex flex-wrap gap-2">
              <Link href="/plitka-dlya-balkona-spb" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border bg-background hover:border-primary/40 hover:bg-accent transition-all text-sm text-foreground font-medium">Плитка для балкона в СПб</Link>
              <Link href="/keramogranit-matovyy-spb" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border bg-background hover:border-primary/40 hover:bg-accent transition-all text-sm text-foreground font-medium">Матовый керамогранит в СПб</Link>
              <Link href="/plitka-yanino-spb" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border bg-background hover:border-primary/40 hover:bg-accent transition-all text-sm text-foreground font-medium">Плитка со склада Янино</Link>
            </div>
          </div>
        </article>
    </div>
  )
}