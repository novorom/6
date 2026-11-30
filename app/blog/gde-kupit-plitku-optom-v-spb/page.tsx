import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

const SITE_URL = "https://cersanit-spb.ru"

export const metadata: Metadata = {
  title: "Где купить плитку оптом в Санкт-Петербурге | Дом Плитки СПб",
  description: "Плитка оптом в СПб от Cersanit. Лучшие цены на оптовую плитку в Петербурге. Официальный дилер. Доставка по городу и области.",
  alternates: { canonical: `${SITE_URL}/blog/gde-kupit-plitku-optom-v-spb` },
  openGraph: { title: "Где купить плитку оптом в Санкт-Петербурге | Дом Плитки СПб", url: `${SITE_URL}/blog/gde-kupit-plitku-optom-v-spb`, siteName: "Дом Плитки CERSANIT", locale: "ru_RU", type: "article" },
}

export default function Article() {
  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: "Где купить плитку оптом в Санкт-Петербурге: советы и цены",
        publisher: { "@type": "Organization", name: "Дом Плитки CERSANIT", url: SITE_URL },
        mainEntityOfPage: `${SITE_URL}/blog/gde-kupit-plitku-optom-v-spb`,
        datePublished: "2026-11-30",
        author: { "@type": "Organization", name: "Дом Плитки CERSANIT" },
      }) }} />
      <article className="mx-auto max-w-4xl px-4 py-10">
        <div className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/">Главная</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/blog">Блог</Link>
          <ChevronRight className="w-4 h-4" />
          <span>Где купить плитку оптом</span>
        </div>

        <h1 className="text-4xl font-bold mb-4">Где купить плитку оптом в Санкт-Петербурге: советы и цены</h1>
        
        <div className="mb-8 text-sm text-muted-foreground">
          <p>Опубликовано: 30 ноября 2026 | Автор: Дом Плитки CERSANIT</p>
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Почему оптовая покупка плитки выгодна для строителей</h2>
          <p className="text-base leading-7 mb-4">
            Оптовое приобретение керамической плитки — это решение, которое позволяет значительно снизить затраты на строительные и отделочные работы. При покупке плитки оптом в Санкт-Петербурге вы получаете скидки от 15 до 40% в зависимости от объема заказа. Это особенно важно при выполнении масштабных проектов: отделке многоквартирных домов, торговых центров или офисных помещений.
          </p>
          <p className="text-base leading-7">
            Компания Cersanit, как официальный дилер в Петербурге, предлагает конкурентные цены на оптовую плитку для профессионалов и строительных компаний. Мы понимаем потребности рынка и предоставляем гибкие условия оплаты, а также возможность отсрочки платежа для постоянных партнеров.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Лучшие места для покупки плитки оптом в СПб</h2>
          <p className="text-base leading-7 mb-4">
            В Санкт-Петербурге плитка оптом доступна в нескольких ключевых местах. Наш основной салон расположен на улице Маршала Казакова, где представлена полная линейка продукции Cersanit. Однако одна из самых удобных локаций — это район Янино, где расположен наш оптовый центр с большим складским запасом.
          </p>
          <p className="text-base leading-7 mb-4">
            Оптовая плитка Янино привлекает покупателей удобным местоположением в северной части города, что значительно экономит время при доставке в районы КАД и Западный берег. Здесь вы найдете весь ассортимент керамической плитки, керамогранита и натурального камня от мировых производителей.
          </p>
          <p className="text-base leading-7">
            Кроме того, мы предлагаем доставку по всему Санкт-Петербургу и Ленинградской области. Заказ можно сделать онлайн через сайт, а специалисты помогут с расчетом необходимого количества материала с учетом отходов.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Прайс-лист и условия оптовых скидок</h2>
          <p className="text-base leading-7 mb-4">
            Цены на плитку оптом в Петербурге зависят от нескольких факторов: типа материала, производителя, размеров плитки и объема заказа. В нашем магазине действует прозрачная система скидок: от 50 кв.м. — скидка 15%, от 100 кв.м. — скидка 25%, от 250 кв.м. и выше — индивидуальные условия.
          </p>
          <p className="text-base leading-7 mb-4">
            Плитка Cersanit представлена в различных ценовых категориях: от экономичных серий до премиальных коллекций с декоративными элементами. Средняя цена за квадратный метр варьируется от 400 до 2500 рублей. Нашим постоянным клиентам и строительным компаниям мы предоставляем дополнительные бонусы и программы лояльности.
          </p>
          <p className="text-base leading-7">
            Актуальный прайс-лист всегда доступен на сайте. Мы регулярно проводим акции и предлагаем специальные предложения на остатки коллекций предыдущих сезонов, что позволяет сэкономить еще больше при покупке больших партий.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Как правильно выбрать плитку оптом: советы профессионалов</h2>
          <p className="text-base leading-7 mb-4">
            При выборе плитки оптом нужно учитывать несколько ключевых параметров. Во-первых, определитесь с типом помещения: для полов обычно требуется более плотный керамогранит, для стен можно выбрать более тонкую керамику. Во-вторых, обратите внимание на размер плитки — крупные форматы выглядят современнее, но требуют более качественной подготовки основания.
          </p>
          <p className="text-base leading-7 mb-4">
            Важно проверить калибр плитки — все элементы партии должны иметь одинаковые размеры. Как официальный дилер Cersanit, мы гарантируем строгий контроль качества всей поставляемой продукции. Коллекции Cersanit включают десятки вариантов расцветок и фактур, от классических однотонных до имитаций натурального камня и древесины.
          </p>
          <p className="text-base leading-7">
            При заказе оптовой плитки в Санкт-Петербурге рекомендуем добавить 10-15% к расчетной площади на обрезку и возможный брак. Наши менеджеры помогут вам рассчитать точное количество материала, учитывая планировку помещения и выбранную схему укладки.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Доставка и монтаж плитки: полный сервис</h2>
          <p className="text-base leading-7 mb-4">
            Дом Плитки CERSANIT предлагает комплексное решение: от оптовой покупки материалов до их доставки и установки. Мы работаем с проверенными курьерскими службами, которые гарантируют безопасную доставку хрупкого товара по всему Санкт-Петербургу и Ленинградской области за 1-3 дня.
          </p>
          <p className="text-base leading-7 mb-4">
            Стоимость доставки зависит от объема и удаленности. Для крупных оптовых заказов (от 500 кв.м.) доставка часто предоставляется бесплатно. Если вам требуется профессиональный монтаж плитки, наша сеть партнеров включает квалифицированных укладчиков с многолетним опытом работы с различными материалами и поверхностями.
          </p>
          <p className="text-base leading-7">
            Заказав плитку оптом Петербурге через наш магазин, вы получаете полную консультацию по укладке, гарантию на материал и поддержку после продажи. Мы готовы работать с проектами любого масштаба и предложить оптимальное решение под ваш бюджет.
          </p>
        </section>
                    <section className="mt-8">
                <h3 className="text-base font-semibold text-foreground mb-4">Товары из этой статьи</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  <Link href="/catalog/keramogranit-soft-concrete-svetlo-seryy-60x120" className="group flex flex-col bg-card rounded-xl border border-border overflow-hidden hover:shadow-md hover:border-primary/30 transition-all"><div className="aspect-square bg-muted" /><div className="p-3"><span className="text-xs text-muted-foreground line-clamp-2">Керамогранит Soft Concrete 60x120</span><span className="mt-2 block text-base font-bold text-foreground">2213 ₽/м²</span></div></Link>
                  <Link href="/catalog/keramogranit-tiffany-belyy-42x42" className="group flex flex-col bg-card rounded-xl border border-border overflow-hidden hover:shadow-md hover:border-primary/30 transition-all"><div className="aspect-square bg-muted" /><div className="p-3"><span className="text-xs text-muted-foreground line-clamp-2">Керамогранит Tiffany белый 42x42</span><span className="mt-2 block text-base font-bold text-foreground">1370 ₽/м²</span></div></Link>
                  <Link href="/catalog/keramogranit-northwood-bezhevyy-18x60" className="group flex flex-col bg-card rounded-xl border border-border overflow-hidden hover:shadow-md hover:border-primary/30 transition-all"><div className="aspect-square bg-muted" /><div className="p-3"><span className="text-xs text-muted-foreground line-clamp-2">Керамогранит Northwood бежевый 18x60</span><span className="mt-2 block text-base font-bold text-foreground">1098 ₽/м²</span></div></Link>
                </div>
                <Link href="/catalog" className="mt-4 inline-flex items-center text-sm text-primary hover:underline font-medium">Весь каталог →</Link>
              </section>
                  <div className="mt-6 p-5 rounded-xl bg-muted/30 border border-border">
            <p className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">По теме</p>
            <div className="flex flex-wrap gap-2">
              <Link href="/plitka-yanino-spb" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border bg-background hover:border-primary/40 hover:bg-accent transition-all text-sm text-foreground font-medium">Плитка со склада Янино</Link>
              <Link href="/magazin-plitki-spb" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border bg-background hover:border-primary/40 hover:bg-accent transition-all text-sm text-foreground font-medium">Магазин плитки в СПб</Link>
              <Link href="/dostavka-plitki-spb" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border bg-background hover:border-primary/40 hover:bg-accent transition-all text-sm text-foreground font-medium">Dostavka Plitki Spb</Link>
            </div>
          </div>
        </article>
    </div>
  )
}