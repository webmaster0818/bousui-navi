import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { citySubsidies, CHECKED_DATE, type CitySubsidy } from "@/lib/subsidies";

export const metadata: Metadata = {
  alternates: { canonical: "/cost/subsidy/list/" },
  title: "ベランダ防水に使える市区町村の補助金一覧｜防水を対象工事に含む自治体【2026年度】",
  description:
    "住宅リフォーム補助の対象工事に「防水」を明記している市区町村を、自治体の公式資料で確認できたものだけ一覧にしました。前橋市・我孫子市・水戸市・松山市・川口市・岡山市など15市の補助額・条件・受付状況を確認日とあわせて掲載しています。ベランダの改修を対象と明記する越谷市も別表に掲載。",
};

const balcony = citySubsidies.filter((c) => c.waterproofScope === "balcony");
const roofWall = citySubsidies.filter((c) => c.waterproofScope === "roofWall");
const balconyRepair = citySubsidies.filter((c) => c.waterproofScope === "balconyRepair");

const faqs = [
  {
    q: "この一覧に載っていない市区町村では、ベランダ防水に補助金は使えませんか。",
    a: "そうとは限りません。この一覧は、自治体の公式資料に「防水」が対象工事として書かれていることを当サイトで確認できた自治体だけを載せています（越谷市は、ベランダの改修を対象と明記している自治体として別の表に載せています）。載っていない自治体の扱いは確認できていないだけですので、お住まいの市区町村の住宅担当課にお問い合わせください。",
  },
  {
    q: "申請はいつすればよいですか。",
    a: "掲載したすべての自治体で、交付決定を受ける前に着工した工事は補助の対象になりません。前橋市・水戸市・西宮市・松山市・長崎市・徳島市は、交付申請の前に申込みや抽選があります。越谷市は、申請が予算額を超えた場合に抽選があります。見積もりを取った段階で窓口に確認し、交付決定の通知を受けてから着工してください。",
  },
  {
    q: "どの業者に頼んでも補助の対象になりますか。",
    a: "なりません。前橋市は市内の業者、我孫子市は市の登録施工事業者（市外からの転入者を除く）、水戸市は本店が市内にある業者など、神栖市は市内の事業者、太田市は本補助金の登録業者、西宮市は市内に主たる事業所を有する施工業者、有田市は市内で1年以上営んでいる施工業者、川口市・長崎市は市内に本社がある業者など、横須賀市は市内に本店のある事業者、松山市・盛岡市・岡山市は市内に営業所・事業所がある業者など、徳島市は市内に本店を有する法人または市内に住所を有する個人の業者、山口市は市内に本社・本店所在地を有する法人または市内に住所を有する個人事業者、越谷市は市内に本社又は本店がある業者による工事が条件です。見積もりを依頼する前に、業者が条件に合うかをご確認ください。",
  },
];

function SubsidyTable({ rows }: { rows: CitySubsidy[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse min-w-[720px]">
        <thead>
          <tr className="bg-gray-50 text-left">
            <th className="border border-gray-200 px-3 py-2 w-28">自治体</th>
            <th className="border border-gray-200 px-3 py-2">{rows.some((c) => c.waterproofScope === "balconyRepair") ? "公式資料の記載（ベランダの改修・雨漏りの改修）" : "公式資料の記載（防水）"}</th>
            <th className="border border-gray-200 px-3 py-2 w-48">補助額</th>
            <th className="border border-gray-200 px-3 py-2 w-56">受付状況（確認日）</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.slug} className="align-top">
              <td className="border border-gray-200 px-3 py-2 font-medium">
                {c.hasPage ? (
                  <Link href={`/cost/subsidy/${c.slug}/`} className="text-[#2563EB] underline">{c.city}</Link>
                ) : (
                  c.city
                )}
                <div className="text-xs text-gray-500">{c.pref}</div>
              </td>
              <td className="border border-gray-200 px-3 py-2">
                <div className="text-xs text-gray-500 mb-1">{c.program}（{c.fiscalYear}）</div>
                「{c.waterproofText}」
                <div className="text-xs text-gray-500 mt-1">出典：{c.waterproofWhere}</div>
                {c.extraQuotes?.map((q) => (
                  <div key={q.text} className="mt-2">
                    「{q.text}」
                    <div className="text-xs text-gray-500 mt-1">出典：{q.where}</div>
                  </div>
                ))}
              </td>
              <td className="border border-gray-200 px-3 py-2">{c.amount}</td>
              <td className="border border-gray-200 px-3 py-2">
                {c.status}
                <div className="text-xs text-gray-500 mt-1">{c.checked ?? CHECKED_DATE}確認</div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SubsidyListPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumb
        items={[
          { label: "助成金・補助金ガイド", href: "/cost/subsidy/" },
          { label: "防水を対象に含む市区町村の補助金一覧" },
        ]}
      />

      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-green-50 text-[#059669] text-xs font-bold px-3 py-1.5 rounded-full mb-4">
          2026年度・2026年11月5日更新
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
          ベランダ防水に使える市区町村の補助金一覧
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          住宅リフォーム補助の対象工事に「防水」を明記している市区町村を、自治体の公式資料で確認できたものに限って掲載しています。「防水」の記載はないものの、ベランダの改修を対象と明記している自治体は別の表に分けています。
        </p>
      </div>

      <section className="bg-white rounded-2xl border-2 border-[#059669]/30 p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">この一覧の結論</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          ベランダの防水を対象工事として公式資料に明記していることを確認できたのは、前橋市・我孫子市・水戸市・太田市（群馬県）・松山市の5市です。太田市は、住宅と同一構造体のベランダを対象とし、防水の工法にウレタン防水・FRP防水・シート防水を挙げています。神栖市・有田市・横須賀市・岡山市は屋根の防水を、長崎市は陸屋根等の防水シート張替工事等を、西宮市・川口市・盛岡市・山口市は屋根などの防水とベランダ・バルコニーの工事（修繕・補修・改修）を、徳島市は住宅の耐久性を高める工事の例として防水工事を、それぞれ対象工事に挙げています。横須賀市は65歳以上の方と同居する世帯、岡山市は空家等の改修に限った制度で、盛岡市は補助金ではなく電子商品券を、山口市は商品券を支給する事業です。
        </p>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          我孫子市は2027年2月10日まで受付（予算に達した場合は終了）です。有田市は、予算額に達した時点で受付を終了するとしています。前橋市は令和8年度の申込み受付を6月10日で終えており、水戸市は後期の抽選・交付申請の受付を終えています。太田市と神栖市は予算に達したため受付を終了し、西宮市は令和8年度の募集を終了しています。岡山市の申請受付は2026年12月18日までで、期限を過ぎました。川口市・盛岡市・松山市・長崎市・横須賀市・徳島市・山口市は令和8年度の受付を終えています（確認日は表に記載）。
        </p>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          越谷市は、公式資料に「防水」の記載はありませんが、Q&amp;Aで「２階のベランダを改修したいが対象となるか。」に「対象となります。」と回答し、屋根の改修に「雨漏りの改修」を挙げています。令和8年度第2期の受付は2026年11月16日で終了しています（2026年11月21日確認）。
        </p>
        <p className="text-sm text-gray-700 leading-relaxed">
          掲載していない自治体は、当サイトで「防水」の記載を確認できていない自治体です。対象外という意味ではありません。国の制度（2026年12月31日でリフォームの受付を終えたみらいエコ住宅2026事業と、介護保険の住宅改修）で防水工事を対象としていない点は、
          <Link href="/cost/subsidy/" className="text-[#2563EB] underline">助成金・補助金ガイド</Link>
          でご説明しています。
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">ベランダの防水を対象工事に明記している自治体</h2>
        <SubsidyTable rows={balcony} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">屋根・外壁の防水を対象工事に明記している自治体</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          次の自治体の公式資料には、屋根・外壁の防水が対象工事として書かれていますが、ベランダの防水と明記した記載はありません（西宮市は「ベランダ又はバルコニーの工事」、川口市は「バルコニー・ベランダの修繕」、盛岡市は「バルコニーの新設や補修」、山口市は「バルコニーの増築・改修」を別に挙げています）。ベランダの防水工事が対象になるかは、申請前に窓口でご確認ください。
        </p>
        <SubsidyTable rows={roofWall} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">ベランダ改修・雨漏りの改修を対象工事に明記している自治体</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          次の自治体の公式資料には「防水」の記載はありませんが、ベランダの改修や雨漏りの改修を対象とする記載があります。防水の補助金として案内している制度ではないため、ベランダの防水工事が対象になるかは、申請前に窓口でご確認ください。
        </p>
        <SubsidyTable rows={balconyRepair} />
      </section>

      <section className="bg-white rounded-2xl border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">自治体ごとの主な条件</h2>
        <div className="space-y-5">
          {citySubsidies.map((c) => (
            <div key={c.slug}>
              <h3 className="font-bold text-gray-900 mb-1">
                {c.city}（{c.pref}）{c.program}
              </h3>
              <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                {c.conditions.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
              {c.hasPage && (
                <p className="text-sm mt-1">
                  <Link href={`/cost/subsidy/${c.slug}/`} className="text-[#2563EB] underline">
                    {c.city}の補助金の詳細
                  </Link>
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#EFF6FF] border border-[#2563EB]/20 rounded-2xl p-6 mb-8">
        <h2 className="text-lg font-bold text-gray-900 mb-3">掲載の基準と調べ方</h2>
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
          <li>自治体の公式サイト・公式PDFの本文に、対象工事として「防水」が書かれている制度だけを掲載しています。</li>
          <li>「防水」の記載はないものの、ベランダの改修を対象と公式資料に明記している自治体は、別の表に分けて掲載しています（防水の補助金とは扱っていません）。</li>
          <li>公式資料の記載は、原文のまま「」で引用しています。</li>
          <li>候補の自治体は、住宅リフォーム推進協議会の「地方公共団体における住宅リフォーム支援制度検索サイト」も参考に探し、掲載の可否は自治体の公式資料で判断しました。</li>
          <li>補助金は年度ごとに内容・受付期間・予算が変わります。申請前に必ず各自治体の窓口でご確認ください。</li>
        </ul>
      </section>

      <section className="bg-white rounded-2xl border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">よくある質問</h2>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
              <p className="font-bold text-gray-900 text-sm mb-1">Q. {f.q}</p>
              <p className="text-sm text-gray-600 leading-relaxed">A. {f.a}</p>
            </div>
          ))}
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      <section className="text-xs text-gray-500 leading-relaxed mb-8">
        <p className="mb-1">出典（{CHECKED_DATE}〜2026年11月5日確認。自治体ごとの確認日は表に記載）：</p>
        <ul className="list-disc pl-5 space-y-0.5">
          {citySubsidies.flatMap((c) =>
            c.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-[#059669] underline">{s.label}</a>
              </li>
            ))
          )}
          <li>
            <a href="https://www.j-reform.com/reform-support/" target="_blank" rel="noopener noreferrer" className="text-[#059669] underline">
              住宅リフォーム推進協議会「地方公共団体における住宅リフォーム支援制度検索サイト」
            </a>
          </li>
        </ul>
      </section>

      <div className="bg-gradient-to-r from-[#2563EB] to-[#1e40af] rounded-2xl p-8 text-white text-center">
        <h2 className="text-xl font-bold mb-3">補助金を含めた費用の確認</h2>
        <p className="text-blue-100 text-sm mb-6">
          補助の条件（市内業者・工事費の下限など）を業者に伝えたうえで見積もりを依頼し、自己負担額をご確認ください。
        </p>
        <Link
          href="/ranking/"
          className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-full transition-colors no-underline"
        >
          <span className="text-xs bg-white text-[#F97316] px-1.5 py-0.5 rounded font-bold">PR</span>
          ベランダ防水の業者を比較する
        </Link>
      </div>
    </div>
  );
}
