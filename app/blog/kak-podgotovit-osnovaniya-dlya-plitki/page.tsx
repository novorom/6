import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

const SITE_URL = "https://cersanit-spb.ru"

export const metadata: Metadata = {
  title: "Как подготовить основание под плитку: пол и стены | Дом Плитки СПб",
  description: "Подробное руководство по подготовке основания под плитку. Узнайте о стяжке, грунтовке и выравнивании поверхности. Советы от официального дилера Cersanit в Санкт-Петербурге.",
  alternates: { canonical: `${SITE_URL}/blog/kak-podgotovit-osnovaniya-dlya-plitki` },
  openGraph: { title: "Как подготовить основание под плитку: пол и стены | Дом Плитки СПб", url: `${SITE_URL}/blog/kak-podgotovit-osnovaniya-dlya-plitki`, siteName: "Дом Плитки CERSANIT", locale: "ru_RU", type: "article" },
}

export default function Article() {
  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: "Как подготовить основание под плитку: пол и стены",
        publisher: { "@type": "Organization", name: "Дом Плитки CERSANIT", url: SITE_URL },
        mainEntityOfPage: `${SITE_URL}/blog/kak-podgotovit-osnovaniya-dlya-plitki`,
        datePublished: "2024-12-21",
        author: { "@type": "Organization", name: "Дом Плитки CERSANIT" },
      }) }} />
      <article className="mx-auto max-w-4xl px-4 py-10">
        <div className="mb-8 flex items-center gap-2 text-sm text-gray-600">
          <Link href="/" className="hover:text-primary">Главная</Link>
          <ChevronRight size={16} />
          <Link href="/blog" className="hover:text-primary">Блог</Link>
          <ChevronRight size={16} />
          <span>Подготовка основания под плитку</span>
        </div>

        <h1 className="text-4xl font-bold mb-6 text-gray-900">Как подготовить основание под плитку: пол и стены</h1>

        <p className="text-lg text-gray-700 mb-8 leading-relaxed">Качественная укладка плитки Cersanit начинается задолго до монтажа самих керамических изделий. Правильная подготовка основания — это фундамент долговечности и красоты вашего интерьера. В этом руководстве мы расскажем обо всех этапах подготовки поверхности, которые необходимо выполнить перед укладкой плитки. Команда Дома Плитки в Санкт-Петербурге и районе Янино готова помочь вам выбрать необходимые материалы и дать экспертные советы.</p>

        <h2 className="text-2xl font-bold mt-10 mb-4 text-gray-900">Оценка состояния поверхности</h2>
        <p className="text-gray-700 mb-4 leading-relaxed">Первый и самый важный шаг в подготовке основания — это визуальный осмотр пола и стен. Необходимо выявить все дефекты, трещины, неровности и влажные участки. Оцените, есть ли уклоны, деформации или отслоения старого покрытия. Если вы укладываете плитку на старый кафель, убедитесь, что он хорошо держится на поверхности. Используйте уровень для проверки ровности основания — допустимый уклон составляет не более 2-3 мм на метр длины. При наличии серьезных проблем может потребоваться полный демонтаж старого покрытия и замена основного слоя.</p>

        <h2 className="text-2xl font-bold mt-10 mb-4 text-gray-900">Выравнивание и создание стяжки под плитку</h2>
        <p className="text-gray-700 mb-4 leading-relaxed">Стяжка под плитку — это выравнивающий слой, который создает идеально ровную поверхность для монтажа керамических изделий. При наличии значительных неровностей (более 5 мм на метр) необходимо выполнить выравнивающую стяжку. Для полов можно использовать цементную стяжку толщиной 20-50 мм или самовыравнивающиеся составы. Для стен применяют специальные выравнивающие смеси меньшей толщины. При создании стяжки убедитесь в правильности уклона для водоснабжения санузлов и кухонь. После заливки стяжке необходимо дать время на полное высыхание — обычно это 28 дней для цементной стяжки. Только после полного затвердевания можно переходить к следующему этапу работ.</p>

        <h2 className="text-2xl font-bold mt-10 mb-4 text-gray-900">Демонтаж старого покрытия и подготовка основания</h2>
        <p className="text-gray-700 mb-4 leading-relaxed">Если вы полностью переделываете помещение, необходимо удалить старый кафель, краску, обои и другие покрытия. Плитка демонтируется долотом и молотком, а также специальным инструментом для удаления керамики. Старый клей и затирка снимаются с помощью перфоратора или шлифовальной машины. После удаления всех слоев поверхность очищается от пыли и грязи. Для удаления рыхлого материала используйте щетку и пылесос. Убедитесь, что основание прочное и устойчивое. Любые остатки старого материала должны быть полностью удалены, так как они могут помешать хорошей адгезии нового покрытия.</p>

        <h2 className="text-2xl font-bold mt-10 mb-4 text-gray-900">Грунтовка под плитку и обработка поверхности</h2>
        <p className="text-gray-700 mb-4 leading-relaxed">Грунтовка — критически важный этап, который часто недооценивают. Грунтовка под плитку укрепляет основание, повышает адгезию клея и предотвращает впитывание влаги в пористые материалы. Выбор грунтовки зависит от типа основания: для бетона используют составы глубокого проникновения, для гипсокартона — специальные грунтовки, для деревянных поверхностей — антисептические составы. Нанесите грунтовку в два слоя, дожидаясь полного высыхания первого слоя перед нанесением второго. Это обычно занимает от 2 до 4 часов в зависимости от влажности и температуры. Правильная грунтовка под плитку обеспечивает надежное сцепление и предотвращает появление пустот под керамикой.</p>

        <h2 className="text-2xl font-bold mt-10 mb-4 text-gray-900">Влагоизоляция и подготовка к укладке</h2>
        <p className="text-gray-700 mb-4 leading-relaxed">В помещениях с повышенной влажностью — ванных комнатах, душевых, кухнях — необходима дополнительная гидроизоляция. Используйте специальные мембраны или жидкие составы для защиты от протечек. Гидроизоляция наносится после грунтовки и должна покрывать всю поверхность, особенно в углах и около труб. При укладке плитки Cersanit в ванной комнате гидроизоляция должна подняться на стены на высоту не менее 1,5 метров. После нанесения гидроизоляции дождитесь полного высыхания согласно инструкции производителя. Только после этого можно приступать к укладке плитки. Правильная подготовка основания — залог того, что ваша плитка прослужит долгие годы без проблем. Команда Дома Плитки в Санкт-Петербурге и Янино всегда готова помочь с выбором материалов и консультацией по технологии укладки.</p>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            <span className="font-semibold">Дом Плитки CERSANIT</span> — официальный дилер керамической плитки и санфарфора Cersanit в Санкт-Петербурге и районе Янино. Мы предлагаем широкий выбор отделочных материалов и профессиональные консультации по их применению.
          </p>
        </div>
                    <section className="mt-8">
                <h3 className="text-base font-semibold text-foreground mb-4">Товары из этой статьи</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  <Link href="/catalog/keramogranit-tiffany-belyy-42x42" className="group flex flex-col bg-card rounded-xl border border-border overflow-hidden hover:shadow-md hover:border-primary/30 transition-all"><div className="aspect-square bg-muted" /><div className="p-3"><span className="text-xs text-muted-foreground line-clamp-2">Керамогранит Tiffany белый 42x42</span><span className="mt-2 block text-base font-bold text-foreground">1370 ₽/м²</span></div></Link>
                  <Link href="/catalog/keramogranit-blend-seryy-60x60" className="group flex flex-col bg-card rounded-xl border border-border overflow-hidden hover:shadow-md hover:border-primary/30 transition-all"><div className="aspect-square bg-muted" /><div className="p-3"><span className="text-xs text-muted-foreground line-clamp-2">Керамогранит Blend серый 60x60</span><span className="mt-2 block text-base font-bold text-foreground">1820 ₽/м²</span></div></Link>
                  <Link href="/catalog/keramogranit-northwood-bezhevyy-18x60" className="group flex flex-col bg-card rounded-xl border border-border overflow-hidden hover:shadow-md hover:border-primary/30 transition-all"><div className="aspect-square bg-muted" /><div className="p-3"><span className="text-xs text-muted-foreground line-clamp-2">Керамогранит Northwood бежевый 18x60</span><span className="mt-2 block text-base font-bold text-foreground">1098 ₽/м²</span></div></Link>
                </div>
                <Link href="/catalog" className="mt-4 inline-flex items-center text-sm text-primary hover:underline font-medium">Весь каталог →</Link>
              </section>
                  <div className="mt-6 p-5 rounded-xl bg-muted/30 border border-border">
            <p className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">По теме</p>
            <div className="flex flex-wrap gap-2">
              <Link href="/keramogranit-spb" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border bg-background hover:border-primary/40 hover:bg-accent transition-all text-sm text-foreground font-medium">Керамогранит в СПб</Link>
              <Link href="/plitka-dlya-vannoj-spb" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border bg-background hover:border-primary/40 hover:bg-accent transition-all text-sm text-foreground font-medium">Плитка для ванной в СПб</Link>
              <Link href="/magazin-plitki-spb" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border bg-background hover:border-primary/40 hover:bg-accent transition-all text-sm text-foreground font-medium">Магазин плитки в СПб</Link>
            </div>
          </div>
        </article>
    </div>
  )
}