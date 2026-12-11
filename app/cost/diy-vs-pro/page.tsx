import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { RelatedGuides } from "@/lib/guides";

export const metadata: Metadata = {
  alternates: { canonical: "/cost/diy-vs-pro/" },
  title: "防水工事はDIY vs プロどちらがお得？【費用・リスク比較】",
  description:
    "ベランダ防水工事のDIYと専門業者への依頼を、費用・品質・リスクの観点で比較しています。DIYが適しているケースと、専門業者に依頼すべきケースを解説します。",
};

const comparisons = [
  {
    aspect: "費用",
    diy: "材料費のみ（金額は製品・面積による）",
    pro: "10平米あたり3.5万〜10万円程度（くらしのマーケット）",
    winner: "diy",
    note: "業者の金額は、くらしのマーケット「ベランダ防水工事の費用相場」（https://curama.jp/rooftop-waterproofing/magazine/2540/・税込・税別の記載なし・2026年10月30日確認）による。DIYは材料費のみだが、道具代や施工不良時の追加費用がかかる場合がある",
  },
  {
    aspect: "仕上がり",
    diy: "ウレタン防水は何層も手作業で塗り重ねるため、施工する人の技術が重要になる",
    pro: "防水工事は職人の技術が仕上がりを左右することもあるため、業者の実績を確認して選ぶ",
    winner: "draw",
    note: "くらしのマーケット「ベランダ防水工事の費用相場」のウレタン防水のデメリット・業者の探し方の記載による（2026年12月11日確認）",
  },
  {
    aspect: "工期",
    diy: "工程と乾燥時間は、使う製品の説明書による",
    pro: "ウレタン防水は家庭用ベランダサイズで1週間程度、FRP防水は広さにもよるが1〜2日",
    winner: "draw",
    note: "業者の工期は、くらしのマーケット「ベランダ防水工事の費用相場」の記載による（2026年12月11日確認）",
  },
  {
    aspect: "保証",
    diy: "× 業者の施工保証はない（自己責任）",
    pro: "業者によって保証の有無・内容・期間が異なる",
    winner: "pro",
    note: "くらしのマーケットは、業者を比べるときに保証の有無だけでなく内容や期間も比べるよう案内している（2026年12月11日確認）",
  },
  {
    aspect: "高所の作業",
    diy: "△ 2階以上のベランダや屋上では転落のおそれがある",
    pro: "事業者は、高さ2m以上の箇所で墜落のおそれがある作業では、足場などの作業床を設けるか、防網や墜落制止用器具などの措置をとる義務がある",
    winner: "pro",
    note: "労働安全衛生規則第518条（e-Gov法令検索・2026年12月11日確認）",
  },
];

const diyOkCases = [
  "既存の防水層が健全で、トップコートの塗り替えのみの場合",
  "1階の地面レベルのバルコニーで足場不要の場合",
  "既存防水に膨れ・剥がれ・大きなひび割れがない場合",
];

const proRequiredCases = [
  "防水層に膨れ・剥がれ・大きなひび割れがある",
  "すでに雨漏りが発生している（または疑いがある）",
  "2階以上のベランダや屋上（転落リスク）",
  "施工後に保証が必要な場合",
];

export default function DiyVsProPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumb
        items={[
          { label: "費用ガイド" },
          { label: "DIYと業者依頼の比較" },
        ]}
      />

      <div className="text-center mb-10">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
          防水工事はDIY vs プロどちらがお得？
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          費用だけで判断せず、品質・保証・リスクを総合的に比較したうえで判断することをおすすめします。
        </p>
        <p className="text-sm text-gray-600 max-w-2xl mx-auto mt-3">
          このページは、防水工事をDIYで行うか専門業者に頼むかを決めるための比較です。安さを重視して格安・激安の防水工事業者を探す場合は
          <Link href="/ranking/cheap/" className="text-[#2563EB] underline">格安・激安の防水工事を選ぶ前に見積もりで確認する項目</Link>
          を、業者・会社の総合ランキングは
          <Link href="/ranking/" className="text-[#2563EB] underline">防水工事の業者・会社ランキング</Link>
          をご覧ください。
        </p>
      </div>

      {/* Comparison Table */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-10">
        <div className="grid grid-cols-12 bg-gray-800 text-white text-sm font-bold">
          <div className="col-span-3 p-4">比較項目</div>
          <div className="col-span-4 p-4 text-center bg-blue-700">DIY</div>
          <div className="col-span-4 p-4 text-center bg-[#2563EB]">専門業者に依頼</div>
          <div className="col-span-1 p-4 text-center text-xs">優位</div>
        </div>
        {comparisons.map((comp, index) => (
          <div key={index} className={`grid grid-cols-12 border-t border-gray-100 text-sm ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
            <div className="col-span-3 p-4 font-bold text-gray-900">{comp.aspect}</div>
            <div className={`col-span-4 p-4 ${comp.winner === "diy" ? "text-[#059669] font-medium" : "text-gray-600"}`}>
              {comp.diy}
            </div>
            <div className={`col-span-4 p-4 ${comp.winner === "pro" ? "text-[#059669] font-medium" : "text-gray-600"}`}>
              {comp.pro}
            </div>
            <div className="col-span-1 p-4 text-center">
              {comp.winner === "diy" ? (
                <span className="text-xs font-bold text-blue-600">DIY</span>
              ) : comp.winner === "pro" ? (
                <span className="text-xs font-bold text-[#2563EB]">PRO</span>
              ) : (
                <span className="text-xs text-gray-400">同等</span>
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="-mt-8 mb-10 text-xs text-gray-500 leading-relaxed">
        出典：専門業者の費用は、くらしのマーケット「
        <a href="https://curama.jp/rooftop-waterproofing/magazine/2540/" target="_blank" rel="noopener noreferrer" className="text-[#2563EB] underline">ベランダ防水工事の費用相場</a>
        」（2024年9月6日更新の記事）の費用相場（10平米あたり3.5万〜10万円程度・ウレタン/FRP/シート/アスファルト防水）によります（税込・税別の記載なし。2026年10月30日確認）。金額は業者の見積もりで確認してください。仕上がり・工期・保証の行も同じ記事の記載（ウレタン防水のデメリット、FRP防水のメリット、業者を比べるときのポイント）によります（2026年12月11日確認）。高所の作業の行は、労働安全衛生規則第518条（
        <a href="https://laws.e-gov.go.jp/law/347M50002000032" target="_blank" rel="noopener noreferrer" className="text-[#2563EB] underline">e-Gov法令検索</a>
        ・2026年12月11日確認）によります。
      </p>

      {/* Verdict */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
          <h2 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
            <span className="text-2xl"></span>
            DIYで対応できるケース
          </h2>
          <ul className="space-y-2">
            {diyOkCases.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <svg className="w-4 h-4 text-[#059669] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
          <h2 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
            <span className="text-2xl"></span>
            専門業者に依頼すべきケース
          </h2>
          <ul className="space-y-2">
            {proRequiredCases.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <svg className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Cost Simulation */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">長い期間の費用で比べる</h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          DIYは材料費だけで始められますが、施工不良があると再施工や雨漏りの修繕が必要になり、費用がかさむ場合があります。業者に依頼する場合は、施工後の保証の範囲と、トップコートの塗り替えなどのメンテナンスの時期も含めて比べてください。金額は業者の見積もりで確認してください。
        </p>
      </div>

      {/* Conclusion */}
      <div className="bg-[#EFF6FF] border border-[#2563EB]/20 rounded-2xl p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">防水層の新設・全面改修は専門業者への依頼を検討してください</h2>
        <p className="text-gray-700 leading-relaxed text-sm">
          DIYは材料費だけで始められますが、業者の施工保証はなく、2階以上のベランダや屋上では高所の作業になります。
          トップコートの塗り替えのみであればDIYも選択肢ですが、防水層の新設・全面改修は専門業者への依頼をおすすめします。
          見積もりで専門業者の費用と保証の内容を確認し、DIYとの費用差を比較してください。
        </p>
      </div>

      <div className="bg-gradient-to-r from-[#2563EB] to-[#1e40af] rounded-2xl p-8 text-white text-center">
        <h2 className="text-xl font-bold mb-3">専門業者の費用を無料で確認</h2>
        <p className="text-blue-100 text-sm mb-6">見積もりを取得したうえで、DIYと比較できます</p>
        <Link
          href="/ranking/"
          className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-full transition-colors no-underline"
        >
          <span className="text-xs bg-white text-[#F97316] px-1.5 py-0.5 rounded font-bold">PR</span>
          無料で見積もりを依頼する
        </Link>
      </div>
      <RelatedGuides path="/cost/diy-vs-pro/" />
    </div>
  );
}
