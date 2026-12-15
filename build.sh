#!/bin/bash
# Build the Sooq Al-Arabeyat (سوق العربيات) Android APK.
set -e

JAVA_HOME=/tmp/jdk
export JAVA_HOME
PATH=/tmp/jdk/bin:$PATH
export PATH

SDK=/tmp/bt/android-14
AJAR=/tmp/plat/android-34/android.jar
PROJ=/downloads/carsouq-android
OUT=/downloads/Sooq-Al-Arabeyat-1.0.apk
KS=$PROJ/keystore/carsouq.keystore
KSPASS=carsouq2026sign
ALIAS=carsouq

cd "$PROJ"
rm -rf build
mkdir -p build/compiled build/classes build/dex build/gen

echo "== 1. compile resources =="
"$SDK/aapt2" compile --dir res -o build/compiled/res.zip

echo "== 2. link resources + assets =="
"$SDK/aapt2" link \
  -o build/base.apk \
  -I "$AJAR" \
  --manifest AndroidManifest.xml \
  -A assets \
  --java build/gen \
  --min-sdk-version 21 \
  --target-sdk-version 34 \
  --version-code 1 \
  --version-name 1.0 \
  build/compiled/res.zip

echo "== 3. compile java =="
javac -encoding UTF-8 -source 8 -target 8 -bootclasspath "$AJAR" -d build/classes \
  $(find src -name '*.java') build/gen/com/eslam/carsouq/R.java

echo "== 4. dex =="
"$SDK/d8" --lib "$AJAR" --min-api 21 --output build/dex $(find build/classes -name '*.class')

echo "== 5. package dex into apk =="
( cd build/dex && zip -q ../base.apk classes.dex )

echo "== 6. zipalign =="
"$SDK/zipalign" -f -p 4 build/base.apk build/aligned.apk

echo "== 7. keystore =="
if [ ! -f "$KS" ]; then
  keytool -genkeypair -keystore "$KS" -alias "$ALIAS" -keyalg RSA -keysize 2048 \
    -validity 10950 -storepass "$KSPASS" -keypass "$KSPASS" \
    -dname "CN=Eslam Nasr, O=Sooq Al Arabeyat, L=10th of Ramadan, C=EG" 2>/dev/null
fi

echo "== 8. sign =="
"$SDK/apksigner" sign --ks "$KS" --ks-key-alias "$ALIAS" \
  --ks-pass "pass:$KSPASS" --key-pass "pass:$KSPASS" \
  --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true \
  --out "$OUT" build/aligned.apk

echo "== 9. verify =="
"$SDK/apksigner" verify --print-certs "$OUT" | head -8
"$SDK/aapt2" dump badging "$OUT" | head -8
ls -lh "$OUT"
