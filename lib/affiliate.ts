// ASP 発行の計測リンク（href・img・パラメータは発行のまま。<a> の中身と rel だけ変更）
// 計測URLは開かないこと。PR 表記はリンクの近くに置く。
export const affiliateLinks: Record<string, string> = {
  // felmat ヌリカエ（1981）2026-12-23 設置。案件は外壁塗装・屋根塗装（ベランダ防水の申込リンクではない）
  nurikae:
    '<a href="https://t.felmat.net/fmcl?ak=Q1981Q.1.K39958H.Z1382286" target="_blank" rel="nofollow sponsored noopener">ヌリカエの公式サイト（外壁・屋根塗装）</a><img src="https://t.felmat.net/fmimp/Q1981Q.K39958H.Z1382286" width="1" height="1" alt="" style="border:none;" />',
};

// リンクの近くに添える説明
export const affiliateNotes: Record<string, string> = {
  nurikae:
    "PR：外壁塗装・屋根塗装の会社紹介サービスの広告リンクです。ベランダ防水だけの工事を相談できるかは、申し込み前に公式サイトでご確認ください。",
};
