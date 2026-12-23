import type { Metadata } from "next";
import Link from "next/link";
import companiesData from "@/data/companies.json";
import reviewsData from "@/data/reviews.json";
import Breadcrumb from "@/components/Breadcrumb";
import { RelatedGuides } from "@/lib/guides";
import { affiliateLinks } from "@/lib/affiliate";

export const metadata: Metadata = {
  alternates: { canonical: "/ranking/" },
  title: "防水工事の優良業者・会社ランキングTOP10【2026年・ベランダ/屋上】",
  description:
    "防水工事の業者・会社10社を対応エリア・防水工事の取扱い範囲・見積もりの取り方・運営形態の4基準で比較。1位 防水工事屋さんPRO（自社施工・29都府県）、2位 ヌリカエ、3位 リショップナビ。建設業許可・防水施工技能士・保証の書面で優良業者を見分ける方法も解説します。",
};

type BasicInfoItem = { label: string; value: string };
type ReviewLite = {
  slug: string;
  companyName: string;
  updatedAt: string;
  basicInfo: BasicInfoItem[];
  ratingBlock: {
    rating: number;
    reviewCount: number;
    fetchedAt: string;
    sourceLabel: string;
  } | null;
};

const reviews = reviewsData as unknown as ReviewLite[];
const reviewBySlug = new Map(reviews.map((r) => [r.slug, r]));

function pickInfo(slug: string, labels: string[]): string {
  const r = reviewBySlug.get(slug);
  if (!r) return "";
  for (const label of labels) {
    const hit = r.basicInfo.find((b) => b.label === label);
    if (hit) return hit.value;
  }
  return "";
}

/**
 * 各社が自社で掲げている訴求のうち、当サイトで裏づけを確認できていない
 * 比較優位の表現（「最多」など）は、判断材料にならないため表示しない。
 */
const UNVERIFIABLE_CLAIM = /最強|最高|最安|最良|最多|業界一|日本一|No\.?1|ナンバーワン|圧倒的|唯一/;

const OPERATOR_LABELS = ["運営", "運営本部"];
const AREA_LABELS = ["対応エリア"];
const FEATURE_LABELS = ["特徴", "取扱い", "店舗展開"];

/** ランキングの評価軸（順位の根拠として本文に明示する4項目） */
const rankingCriteria = [
  {
    axis: "対応エリア",
    detail:
      "各社の公式サイトに記載された対応地域を確認し、全国対応か、掲載都道府県が限られるか、加盟店ごとに対応が変わるかを区別しています。",
  },
  {
    axis: "防水工事の取扱い範囲",
    detail:
      "防水工事に特化しているか、外壁塗装・屋根塗装など外装リフォーム全般の一部として防水を扱うかを確認しています。ウレタン・シート・FRPなど工法の指定ができるかも判断材料です。",
  },
  {
    axis: "見積もりの取り方",
    detail:
      "一括見積もり型・個別紹介型・料金表示型のどれにあたるか、相談や見積もりが無料の範囲はどこまでかを確認しています。",
  },
  {
    axis: "運営形態",
    detail:
      "運営会社（法人格・本社所在地）と、サービスの形（専門業者紹介・仲介・フランチャイズ本部・出店型プラットフォーム）を確認しています。施工するのは運営会社か加盟店かで、責任の所在が変わります。",
  },
];

/** 「優良業者」を見極めるチェック項目（工法比較ページの業者選びのポイントと同一基準） */
const goodContractorChecks = [
  {
    title: "防水施工技能士など資格の有無を確認する",
    detail:
      "防水工事は工法だけでなく施工技術で仕上がりが変わります。有資格者が在籍しているか、防水工事の施工実績を提示できるかを確認します。",
  },
  {
    title: "保証内容を書面で確認する",
    detail:
      "保証年数だけでなく、対象範囲（防水層のみか、下地補修まで含むか）と免責条件を書面で確認します。保証の主体が運営会社か施工店かも確認しておきます。",
  },
  {
    title: "アフターメンテナンスの体制を確認する",
    detail:
      "防水層はトップコートの塗り替えなど定期メンテナンスが前提です。点検の頻度、連絡窓口、施工店が変わった場合の対応を確認します。",
  },
  {
    title: "3社以上から相見積もりを取る",
    detail:
      "同じ工事でも見積もりの内訳の立て方は業者ごとに異なります。面積・工法・下地補修・足場の項目が分かれているかを見比べると、金額の妥当性を判断しやすくなります。",
  },
];

const rankingFaqs = [
  {
    q: "防水工事は大手の会社に頼んだほうが安心ですか。",
    a: "会社の規模だけでは判断できません。国土交通大臣許可か都道府県知事許可かは営業所を置く都道府県の数で決まる区分で、施工できる地域や技術の差を表すものではありません（国土交通省）。大手が窓口になっても、施工するのは下請けの専門業者という場合があります。施工する会社の名前と、防水工事業の許可・保証書の内容を確かめてください。",
  },
  {
    q: "このランキングは何を基準に順位を決めていますか。",
    a: "対応エリア・防水工事の取扱い範囲・見積もりの取り方・運営形態の4項目を確認したうえで、編集部が総合的に判断して順位を決定しています。掲載料や広告費で順位は変わりません。金額の安さは順位に含めていません。工事金額は面積・下地の状態・足場の要否で変わるためです。",
  },
  {
    q: "掲載している口コミ評価はどこから取得したものですか。",
    a: "Googleマップに公開されている評価のうち、当サイトが取得日を記録して確認できたものだけを、取得日とあわせて掲載しています。確認できていない会社は「未取得」と表示し、数字は掲載していません。各社の検証内容は口コミ検証ページに掲載しています。",
  },
  {
    q: "屋上の防水工事を頼める会社も含まれていますか。",
    a: "含まれています。掲載10社はいずれもベランダ・バルコニーに加えて屋上の防水工事に対応しています。屋上のような広い面積ではシート防水やウレタン防水が選ばれることが多く、工法ごとの適性は工法比較ページで整理しています。",
  },
  {
    q: "優良業者かどうかはどこで見分ければよいですか。",
    a: "資格の有無、保証内容の書面化、アフターメンテナンス体制、相見積もりへの対応の4点で判断します。運営会社と実際に施工する会社が別のサービスでは、保証の主体がどちらかを必ず確認してください。",
  },
  {
    q: "格安の業者に依頼しても問題ありませんか。",
    a: "㎡単価が安くても、足場・既存防水の撤去・下地補修が別途になっていると総額は変わります。見積もりの内訳が分かれているか、追加費用の発生条件が明記されているかを確認してください。費用を抑えたい場合は、見積もりで確認する項目のページをご参照ください。",
  },
];

export default function RankingPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumb items={[{ label: "業者ランキング" }]} />

      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-[#EFF6FF] text-[#2563EB] text-xs font-bold px-3 py-1.5 rounded-full mb-4">
          2026年版・掲載10社
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
          防水工事の優良業者・会社ランキングTOP10【ベランダ・屋上】
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
          防水工事の優良業者は、建設業許可（防水工事業）、防水施工技能士の在籍、保証の書面、見積もりの内訳で見分けます。防水施工技能士は、職業能力開発促進法にもとづく国家検定「技能検定」の防水施工職種に合格した人が名乗れる資格です（厚生労働省）。本ページでは、ベランダ・バルコニーと屋上の防水工事を依頼できる業者・会社10社を、対応エリア・防水工事の取扱い範囲・見積もりの取り方・運営形態の4基準で比較しています。運営会社と口コミ評価は、当サイトが取得日を記録して一次確認できた情報のみを掲載しています。
        </p>
        <div className="max-w-3xl mx-auto mt-6 text-left bg-white border border-gray-200 rounded-2xl p-5">
          <p className="text-sm font-bold text-gray-900 mb-2">防水工事の業者・会社ランキング 上位3社（各社の公式サイトで2026年12月1日確認）</p>
          <ol className="text-sm text-gray-800 leading-relaxed space-y-2 list-decimal pl-5">
            <li>
              <strong>防水工事屋さんPRO</strong>（運営：株式会社GRACE）：公式サイトに「完全自社施工」と記載があります。対応エリアは公式の一覧に掲載された29都府県で、相談・点検・見積もりは無料です。
            </li>
            <li>
              <strong>ヌリカエ</strong>（運営：株式会社Re:Fact）：外壁・屋根塗装などの業者を紹介するサービスで、掲載社数は5,718社（公式表示・12月1日更新）です。財務状況・工事実績・クレームの有無などの審査基準をクリアした会社を掲載し、相談と業者の紹介は無料です。
            </li>
            <li>
              <strong>リショップナビ</strong>（運営：株式会社じげん）：加盟リフォーム会社 約4,000社の中から最大5社を無料で紹介します。契約した会社が倒産した場合に前払金の返還や代わりの会社の紹介を受けられる「リショップナビ安心保証」があります。
            </li>
          </ol>
          <p className="text-xs text-gray-600 mt-3">
            順位は上の4基準によるもので、工事金額の安さと掲載料は含めていません。このページは業者・会社の総合ランキングです。安さを重視して格安の防水工事業者を探す場合は
            <Link href="/ranking/cheap/" className="text-[#2563EB] underline">格安・激安の防水工事を選ぶ前に見積もりで確認する項目</Link>
            を、DIYで済ませるか業者に頼むかを決める場合は
            <Link href="/cost/diy-vs-pro/" className="text-[#2563EB] underline">防水工事はDIYとプロのどちらがよいか</Link>
            をご覧ください。出典：
            <a href="https://bousui-pro.com/" target="_blank" rel="nofollow noopener" className="underline">防水工事屋さんPRO 公式サイト</a>・
            <a href="https://www.nuri-kae.jp/" target="_blank" rel="nofollow noopener" className="underline">ヌリカエ 公式サイト</a>・
            <a href="https://rehome-navi.com/" target="_blank" rel="nofollow noopener" className="underline">リショップナビ 公式サイト</a>（2026年12月1日確認）
          </p>
        </div>
        <div className="max-w-3xl mx-auto mt-6 text-left bg-[#EFF6FF] border border-[#2563EB]/20 rounded-2xl p-5">
          <p className="text-sm font-bold text-[#2563EB] mb-2">屋上・ベランダの防水工事で優良業者を見分ける3つの確認</p>
          <ol className="text-sm text-gray-800 leading-relaxed space-y-2 list-decimal pl-5">
            <li>
              <strong>建設業許可（防水工事業）</strong>：工事1件の請負代金が500万円以上（消費税を含む）の防水工事を請け負うには、建設業法第3条にもとづく許可が必要です（国土交通省）。屋上の全面改修など金額が大きい工事では、国土交通省の
              <a href="https://etsuran2.mlit.go.jp/TAKKEN/" target="_blank" rel="nofollow noopener" className="text-[#2563EB] underline">建設業者・宅建業者等企業情報検索システム</a>
              で許可の業種を確認できます。500万円未満の工事は許可がなくても請け負えるため、許可の有無だけで良し悪しは判断できません。
            </li>
            <li>
              <strong>保証の書面</strong>：保証の期間と対象となる範囲（防水層・トップコート・雨漏り）が、契約前に書面で示されるかを確認します。あわせて、その工事に「リフォーム瑕疵保険」を付けられるかも契約前に確認できます。リフォーム瑕疵保険は、リフォーム工事の請負契約を対象に、工事をした部分の不具合の補修費用などが支払われる保険で、保険期間は商品により1〜10年です（国土交通省）。
            </li>
            <li>
              <strong>見積もりの内訳</strong>：現地調査で実測した面積、工法と材料、既存防水層の撤去と下地補修の範囲、施工を自社で行うかが記載されているかを確認します。住まいるダイヤル（国土交通大臣指定の住まいの相談窓口）では、契約前のリフォーム見積書を無料で確認するサービスを行っています。
            </li>
          </ol>
          <p className="text-xs text-gray-600 mt-3">
            詳しくは<Link href="/guide/where-to-ask/" className="text-[#2563EB] underline">ベランダ防水工事はどこに頼む？依頼先の種類と建設業許可の確認方法</Link>で解説しています。出典：
            <a href="https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000080.html" target="_blank" rel="nofollow noopener" className="underline">国土交通省「建設業の許可とは」</a>・
            <a href="https://www.chord.or.jp/reform/index.html" target="_blank" rel="nofollow noopener" className="underline">住まいるダイヤル「リフォームの見積書に関する相談」</a>・<a href="https://www.chord.or.jp/" target="_blank" rel="nofollow noopener" className="underline">住まいるダイヤル</a>・
            <a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/ability_skill/ginoukentei/index.html" target="_blank" rel="nofollow noopener" className="underline">厚生労働省「技能検定制度について」</a>・
            <a href="https://www.mhlw.go.jp/content/001294212.pdf" target="_blank" rel="nofollow noopener" className="underline">厚生労働省「技能検定職種一覧表」</a>（2026年11月20日確認）・
            <a href="https://www.mlit.go.jp/jutakukentiku/jutaku-kentiku.files/kashitanpocorner/jigyousya/about_reform.html" target="_blank" rel="nofollow noopener" className="underline">国土交通省「リフォーム瑕疵保険」</a>（2026年12月1日確認）
          </p>
        </div>
        <div className="flex justify-center gap-3 mt-4 flex-wrap">
          <Link
            href="/ranking/cheap/"
            className="text-sm text-[#2563EB] bg-[#EFF6FF] px-4 py-2 rounded-full font-medium hover:bg-blue-100 transition-colors no-underline"
          >
            見積もりで確認する項目
          </Link>
          <Link
            href="/method/comparison/"
            className="text-sm text-[#2563EB] bg-[#EFF6FF] px-4 py-2 rounded-full font-medium hover:bg-blue-100 transition-colors no-underline"
          >
            工法から選ぶ
          </Link>
        </div>
      </div>

      {/* ランキングの根拠 */}
      <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 mb-10">
        <h2 className="text-xl font-bold text-gray-900 mb-2">このランキングの評価基準</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-5">
          防水工事は、施工するのが運営会社そのものか加盟店かによって、対応エリアも保証の主体も変わります。そのため当サイトでは、公式サイトで確認できる次の4項目を判断材料にして順位を組み立てています。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {rankingCriteria.map((c, i) => (
            <div key={c.axis} className="bg-[#EFF6FF] rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-6 bg-[#2563EB] text-white text-xs font-bold rounded-md flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <h3 className="font-bold text-gray-900 text-sm">{c.axis}</h3>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{c.detail}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 pt-5 space-y-3 text-sm text-gray-700 leading-relaxed">
          <p>
            <span className="font-bold text-gray-900">順位に含めていないもの：</span>
            工事金額の安さは順位に反映していません。防水工事の金額は面積・下地の状態・足場の要否で変わり、同じ会社でも現場ごとに差が出るためです。金額の決まり方は
            <Link href="/cost/price/" className="text-[#2563EB] font-medium">費用相場のページ</Link>
            にまとめています。費用を抑えるために見積書で確認する項目は
            <Link href="/ranking/cheap/" className="text-[#2563EB] font-medium">見積もりで確認する項目</Link>
            のページにまとめています。
          </p>
          <p>
            <span className="font-bold text-gray-900">口コミ評価の扱い：</span>
            Googleマップの評価は、当サイトが取得日を記録して確認できたものだけを取得日とセットで掲載しています。確認できていない会社は「未取得」と表示し、件数の数字は掲載していません。検証の内容は
            <Link href="/review/" className="text-[#2563EB] font-medium">口コミ検証記事</Link>
            にまとめています。
          </p>
          <p>
            <span className="font-bold text-gray-900">広告との関係：</span>
            掲載料・広告費によって順位は変わりません。編集方針は
            <Link href="/content-policy/" className="text-[#2563EB] font-medium">記事の制作ポリシー</Link>
            に記載しています。PR表記のあるリンクは広告リンクです。
          </p>
        </div>
      </section>

      {/* Ranking List */}
      <h2 className="text-xl font-bold text-gray-900 mb-4">総合ランキング（防水工事の業者・会社10社）</h2>
      <div className="space-y-4">
        {companiesData.map((company, index) => {
          const rb = reviewBySlug.get(company.slug)?.ratingBlock ?? null;
          const operator = pickInfo(company.slug, OPERATOR_LABELS);
          const area = pickInfo(company.slug, AREA_LABELS);
          const feature = pickInfo(company.slug, FEATURE_LABELS);

          return (
            <div
              key={company.slug}
              className={`bg-white rounded-2xl border-2 p-6 ${
                index === 0
                  ? "border-yellow-300 shadow-lg"
                  : index === 1
                  ? "border-gray-200 shadow"
                  : index === 2
                  ? "border-orange-200 shadow"
                  : "border-gray-100"
              }`}
            >
              <div className="flex items-start gap-4 flex-wrap md:flex-nowrap">
                {/* Rank */}
                <div className="flex-shrink-0 text-center">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                      index < 3 ? "bg-gradient-to-br from-yellow-50 to-orange-50" : "bg-gray-50"
                    }`}
                  >
                    <span
                      className={`text-2xl font-black ${
                        index < 3 ? "text-[#F97316]" : "text-gray-400"
                      }`}
                    >
                      {index + 1}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">{index + 1}位</div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{company.name}</h3>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                      {company.category}
                    </span>
                    {index < 3 && (
                      <span className="text-xs bg-[#EFF6FF] text-[#2563EB] font-bold px-2 py-0.5 rounded-full">
                        編集部おすすめ
                      </span>
                    )}
                  </div>

                  {/* 一次確認できた情報のみを掲載 */}
                  <dl className="text-sm text-gray-700 space-y-1 mb-3">
                    {operator && (
                      <div className="flex gap-2">
                        <dt className="text-gray-500 flex-shrink-0 w-20">運営会社</dt>
                        <dd className="flex-1">{operator}</dd>
                      </div>
                    )}
                    {area && (
                      <div className="flex gap-2">
                        <dt className="text-gray-500 flex-shrink-0 w-20">対応エリア</dt>
                        <dd className="flex-1">{area}</dd>
                      </div>
                    )}
                    {feature && (
                      <div className="flex gap-2">
                        <dt className="text-gray-500 flex-shrink-0 w-20">サービス</dt>
                        <dd className="flex-1">{feature}</dd>
                      </div>
                    )}
                  </dl>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {company.features
                      .filter((f) => !UNVERIFIABLE_CLAIM.test(f))
                      .slice(0, 3)
                      .map((f, i) => (
                        <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {f}
                        </span>
                      ))}
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                    <span>掲載エリア区分：{company.coverage || "公式に記載なし"}</span>
                    <span>保証：{company.warranty || "公式に記載なし"}</span>
                    <span className="text-[#059669] font-bold">掲載価格帯：{company.priceRange || "公式に記載なし"}</span>
                  </div>
                </div>

                {/* Score & CTA */}
                <div className="flex-shrink-0 text-center w-full md:w-36">
                  {rb ? (
                    <>
                      <div className="text-[11px] text-gray-400 mb-1">Googleマップ評価</div>
                      <div className="flex items-center justify-center md:justify-end gap-1 mb-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg
                            key={star}
                            className={`w-3.5 h-3.5 ${
                              star <= Math.floor(rb.rating) ? "text-yellow-400" : "text-gray-200"
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <div className="text-xl font-bold text-gray-900 mb-1">{rb.rating}</div>
                      <div className="text-[11px] text-gray-500 mb-3 leading-snug">
                        {`出典：${rb.sourceLabel} ${rb.reviewCount}件（${rb.fetchedAt}取得）`}
                      </div>
                    </>
                  ) : (
                    <div className="text-[11px] text-gray-500 mb-3 leading-snug">Googleマップ評価：未取得</div>
                  )}
                  <Link
                    href={`/company/${company.slug}/`}
                    className="block text-center bg-[#2563EB] hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl transition-colors no-underline text-xs mb-2"
                  >
                    詳細を見る
                  </Link>
                  <Link
                    href={`/review/${company.slug}/`}
                    className="block text-center border border-[#2563EB] text-[#2563EB] hover:bg-[#EFF6FF] font-bold py-2 px-4 rounded-xl transition-colors no-underline text-xs mb-2"
                  >
                    口コミ検証を読む
                  </Link>
                  {affiliateLinks[company.slug] ? (
                  <div>
                    <div
                      className="[&_a]:block [&_a]:text-center [&_a]:bg-[#F97316] hover:[&_a]:bg-orange-600 [&_a]:!text-white [&_a]:font-bold [&_a]:py-2 [&_a]:px-2 [&_a]:rounded-xl [&_a]:no-underline [&_a]:text-xs"
                      dangerouslySetInnerHTML={{ __html: affiliateLinks[company.slug] }}
                    />
                    <p className="mt-1 text-[11px] leading-snug text-gray-500">PR：外壁塗装・屋根塗装の紹介サービスの広告リンク</p>
                  </div>
                  ) : company.officialUrl && (
                  <a
                    href={company.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="block text-center bg-[#F97316] hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-xl transition-colors no-underline text-xs"
                  >
                    <span className="text-xs bg-white text-[#F97316] px-1 py-0.5 rounded font-bold mr-1">PR</span>
                    見積もり
                  </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 一次確認した運営会社一覧 */}
      <section className="mt-12">
        <h2 className="text-xl font-bold text-gray-900 mb-2">運営会社・対応エリア一覧（当サイトの一次確認情報）</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          各社の公式サイトおよびGoogleマップで当サイトが確認した情報です。評価は取得日時点のもので、その後変動する場合があります。確認できなかった項目は「未取得」と表記しています。
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
          <table className="w-full text-sm min-w-[720px]">
            <thead>
              <tr className="bg-gray-50 text-left text-gray-600">
                <th className="px-4 py-3 font-bold">順位・サービス</th>
                <th className="px-4 py-3 font-bold">運営会社</th>
                <th className="px-4 py-3 font-bold">対応エリア（公式記載）</th>
                <th className="px-4 py-3 font-bold">Googleマップ評価</th>
                <th className="px-4 py-3 font-bold">詳細</th>
              </tr>
            </thead>
            <tbody>
              {companiesData.map((company, index) => {
                const rb = reviewBySlug.get(company.slug)?.ratingBlock ?? null;
                return (
                  <tr key={company.slug} className="border-t border-gray-100 align-top">
                    <td className="px-4 py-3">
                      <span className="text-xs text-gray-400 mr-1">{index + 1}位</span>
                      <span className="font-bold text-gray-900">{company.name}</span>
                      <div className="text-xs text-gray-500 mt-0.5">{company.category}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {pickInfo(company.slug, OPERATOR_LABELS) || "未取得"}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {pickInfo(company.slug, AREA_LABELS) || "未取得"}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {rb ? (
                        <>
                          <span className="font-bold text-gray-900">
                            {rb.rating}／{rb.reviewCount}件
                          </span>
                          <div className="text-xs text-gray-500 mt-0.5">{rb.fetchedAt}取得</div>
                        </>
                      ) : (
                        "未取得"
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <Link href={`/company/${company.slug}/`} className="text-[#2563EB] font-medium">
                        会社情報
                      </Link>
                      <span className="text-gray-300 mx-1">/</span>
                      <Link href={`/review/${company.slug}/`} className="text-[#2563EB] font-medium">
                        口コミ
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 優良業者の見極め */}
      <section className="mt-12 bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-2">優良業者を見極める4つの確認事項</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-5">
          「屋上防水工事の優良業者」を探すとき、比較サイトの掲載順だけでは判断材料が不足します。見積もりを取得した後、次の4点を確認すると候補を絞り込みやすくなります。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {goodContractorChecks.map((c, i) => (
            <div key={c.title} className="border border-gray-100 rounded-xl p-4">
              <h3 className="font-bold text-gray-900 text-sm mb-1">
                {i + 1}. {c.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{c.detail}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-600 leading-relaxed mt-5">
          工法ごとの適性は
          <Link href="/method/comparison/" className="text-[#2563EB] font-medium">工法比較のページ</Link>
          で整理しています。見積書の項目の読み方は
          <Link href="/cost/price/" className="text-[#2563EB] font-medium">費用相場のページ</Link>
          を参照してください。
        </p>
      </section>

      {/* 大手と地域の専門業者 */}
      <section className="mt-12 bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">防水工事の大手とはどこか｜大手と地域の専門業者の違い</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          防水工事について、売上高で順位をつけた公的なランキングはありません。会社の規模を比べるときに使える公的な材料は、建設業許可の区分と資本金です。国土交通省の調査では、2026年（令和8年）3月末時点で防水工事業の許可を持つ業者は43,365業者で、2000年（平成12年）3月末の14,977業者のおよそ2.9倍です。このうち、2つ以上の都道府県に営業所を置く「国土交通大臣許可」の業者は2,920業者、残る40,445業者は1つの都道府県だけに営業所を置く「都道府県知事許可」の業者です。資本金3億円以上の法人は537業者で、防水工事の多くは各地域の中小の専門業者が担っています。
        </p>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          大臣許可か知事許可かは、営業所をどこに置いているかで決まる区分です。国土交通省は、知事許可の業者でも全国どこでも工事ができると説明しています。大臣許可だからといって、施工の技術や対応できる地域が上だとはいえません。
        </p>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          ハウスメーカーや全国規模のリフォーム会社に頼むと、相談・契約の窓口は大手になりますが、防水層をつくる工事は防水の専門業者が下請けとして行う場合もあります。会社の大きさで決めるより、「誰が施工するか」を契約の前に確かめておくほうが確実です。
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="bg-gray-50 text-left text-gray-600">
                <th className="px-4 py-3 font-bold">依頼先</th>
                <th className="px-4 py-3 font-bold">相談・契約の相手</th>
                <th className="px-4 py-3 font-bold">実際に施工する会社</th>
                <th className="px-4 py-3 font-bold">契約前に確かめること</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-100 align-top">
                <td className="px-4 py-3">ハウスメーカー・全国規模のリフォーム会社</td>
                <td className="px-4 py-3">その大手の会社</td>
                <td className="px-4 py-3">下請けの防水専門業者の場合がある</td>
                <td className="px-4 py-3">施工する会社の名前と、その会社が防水工事業の許可を持っているか</td>
              </tr>
              <tr className="border-t border-gray-100 align-top">
                <td className="px-4 py-3">複数の都道府県に営業所がある防水専門会社（大臣許可）</td>
                <td className="px-4 py-3">その会社</td>
                <td className="px-4 py-3">自社か協力会社</td>
                <td className="px-4 py-3">担当する営業所と、施工が自社か協力会社か</td>
              </tr>
              <tr className="border-t border-gray-100 align-top">
                <td className="px-4 py-3">地域の防水専門業者（知事許可、または許可が不要な小規模工事のみの業者）</td>
                <td className="px-4 py-3">その業者</td>
                <td className="px-4 py-3">多くはその業者</td>
                <td className="px-4 py-3">防水工事業の許可・防水施工技能士・保証書</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed mt-3">
          出典：
          <a href="https://www.mlit.go.jp/report/press/content/002000769.pdf" target="_blank" rel="noopener noreferrer" className="underline">国土交通省「建設業許可業者数調査の結果について－建設業許可業者の現況（令和8年3月末現在）－」</a>
          （令和8年5月15日）／
          <a href="https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000080.html" target="_blank" rel="noopener noreferrer" className="underline">国土交通省「建設業の許可とは」</a>
          （2026年12月17日確認）
        </p>
      </section>

      {/* 目的別インデックス */}
      <section className="mt-12">
        <h2 className="text-xl font-bold text-gray-900 mb-4">目的別に業者・会社を選ぶ</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/ranking/cheap/"
            className="bg-white rounded-xl border border-gray-200 p-4 hover:border-[#2563EB] transition-colors no-underline"
          >
            <div className="font-bold text-gray-900 text-sm mb-1">費用を抑えて依頼する</div>
            <div className="text-xs text-gray-500 leading-relaxed">費用を抑えるために見積書で確認する項目</div>
          </Link>
          <Link
            href="/method/comparison/"
            className="bg-white rounded-xl border border-gray-200 p-4 hover:border-[#2563EB] transition-colors no-underline"
          >
            <div className="font-bold text-gray-900 text-sm mb-1">工法から選ぶ</div>
            <div className="text-xs text-gray-500 leading-relaxed">ウレタン・シート・FRP・絶縁工法の比較</div>
          </Link>
          <Link
            href="/cost/price/"
            className="bg-white rounded-xl border border-gray-200 p-4 hover:border-[#2563EB] transition-colors no-underline"
          >
            <div className="font-bold text-gray-900 text-sm mb-1">費用の決まり方を知る</div>
            <div className="text-xs text-gray-500 leading-relaxed">工法別・面積別の単価と追加費用の項目</div>
          </Link>
          <Link
            href="/review/"
            className="bg-white rounded-xl border border-gray-200 p-4 hover:border-[#2563EB] transition-colors no-underline"
          >
            <div className="font-bold text-gray-900 text-sm mb-1">口コミを読む</div>
            <div className="text-xs text-gray-500 leading-relaxed">10社の口コミ・運営会社の検証記事</div>
          </Link>
          <Link
            href="/guide/condominium/"
            className="bg-white rounded-xl border border-gray-200 p-4 hover:border-[#2563EB] transition-colors no-underline"
          >
            <div className="font-bold text-gray-900 text-sm mb-1">マンションのベランダ防水</div>
            <div className="text-xs text-gray-500 leading-relaxed">管理組合と区分所有者の分担（国土交通省 マンション標準管理規約）</div>
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="text-xl font-bold text-gray-900 mb-4">ランキングについてよくある質問</h2>
        <div className="space-y-3">
          {rankingFaqs.map((faq) => (
            <details key={faq.q} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 cursor-pointer font-bold text-gray-900 hover:bg-gray-50 list-none text-sm">
                <span className="flex items-start gap-3">
                  <span className="text-[#2563EB] font-black flex-shrink-0">Q</span>
                  {faq.q}
                </span>
                <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 py-4 bg-gray-50 border-t border-gray-100">
                <div className="flex gap-3">
                  <span className="text-[#F97316] font-black text-sm flex-shrink-0">A</span>
                  <p className="text-sm text-gray-700 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="mt-12 bg-gradient-to-r from-[#2563EB] to-[#1e40af] rounded-2xl p-8 text-white text-center">
        <h2 className="text-2xl font-bold mb-3">複数社の見積もりの比較</h2>
        <p className="text-blue-100 mb-6 text-sm">
          同じ工事でも見積書の内訳の立て方は業者ごとに異なります。複数社から見積もりを取得して項目を比較することが、条件に合う業者を選ぶうえで有効です。
        </p>
        <Link
          href="/ranking/"
          className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-full transition-colors no-underline"
        >
          <span className="text-xs bg-white text-[#F97316] px-1.5 py-0.5 rounded font-bold">PR</span>
          無料で一括見積もりを依頼する
        </Link>
      </div>
      <RelatedGuides path="/ranking/" />
    </div>
  );
}
