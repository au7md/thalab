#!/usr/bin/env bash
# توليد بيان بصمات صفحات المصحف SHA256SUMS بجانب الصفحات المنشورة.
#
# الاستخدام (داخل مستودع thalab، في خطوة CI نفسها التي
# تبني/تنشر صفحات docs/mushaf/v1.1.1، وبعد اكتمال الصفحات):
#   bash generate_mushaf_manifest.sh <مجلد-الصفحات>
# مثال: bash generate_mushaf_manifest.sh docs/mushaf/v1.1.1
#
# يفشل بصوت عالٍ إن لم توجد 604 صفحات page_001.webp..page_604.webp
# بالضبط، حتى لا يُنشر بيان ناقص يعتمد التطبيق عليه جزئيًا.
# التطبيق يجلبه من $kMushafPagesBaseUrl/SHA256SUMS ويتحقق من
# كل صفحة موجودة/منزّلة عند توفره (MushafPageIntegrity).
set -euo pipefail

dir="${1:?الاستخدام: generate_mushaf_manifest.sh <مجلد-الصفحات>}"
cd "$dir"

count="$(find . -maxdepth 1 -name 'page_???.webp' | wc -l | tr -d ' ')"
if [ "$count" != "604" ]; then
  echo "خطأ: وُجدت $count صفحة، المتوقع 604 بالضبط — لا بيان" >&2
  exit 1
fi
for p in $(seq -w 1 604); do
  # seq -w يعطي 001..604 عند نهاية 604
  [ -f "page_${p}.webp" ] || { echo "خطأ: page_${p}.webp مفقودة" >&2; exit 1; }
done

# صيغة sha256sum القياسية، مرتبة برقم الصفحة، أسماء مجردة بلا مسار.
ls page_???.webp | sort | xargs sha256sum > SHA256SUMS.tmp
lines="$(wc -l < SHA256SUMS.tmp | tr -d ' ')"
if [ "$lines" != "604" ]; then
  echo "خطأ: البيان $lines سطرًا، المتوقع 604" >&2
  rm -f SHA256SUMS.tmp
  exit 1
fi
mv SHA256SUMS.tmp SHA256SUMS
echo "SHA256SUMS جاهز: 604 بصمة في $dir"
