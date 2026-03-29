<!DOCTYPE html><html><body><div id="root"></div><script type="text/babel">
import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Calculator, Info, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

function safeNum(v) {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : null;
}

function round1(v) {
  return Number.isFinite(v) ? Math.round(v * 10) / 10 : "-";
}

export default function VertebralCompressionRatioCalculator() {
  const [mode, setMode] = useState("adjacent");

  const [aFx, setAFx] = useState("");
  const [aUpper, setAUpper] = useState("");
  const [aLower, setALower] = useState("");

  const [mFx, setMFx] = useState("");
  const [mUpper, setMUpper] = useState("");
  const [mLower, setMLower] = useState("");

  const [wedgeAnterior, setWedgeAnterior] = useState("");
  const [wedgePosterior, setWedgePosterior] = useState("");

  const adjacentAnterior = useMemo(() => {
    const fx = safeNum(aFx);
    const up = safeNum(aUpper);
    const low = safeNum(aLower);
    if ([fx, up, low].some((v) => v === null)) return null;
    const ref = (up + low) / 2;
    if (ref <= 0) return null;
    const compression = ((ref - fx) / ref) * 100;
    const remaining = (fx / ref) * 100;
    return { ref, compression, remaining };
  }, [aFx, aUpper, aLower]);

  const adjacentMiddle = useMemo(() => {
    const fx = safeNum(mFx);
    const up = safeNum(mUpper);
    const low = safeNum(mLower);
    if ([fx, up, low].some((v) => v === null)) return null;
    const ref = (up + low) / 2;
    if (ref <= 0) return null;
    const compression = ((ref - fx) / ref) * 100;
    const remaining = (fx / ref) * 100;
    return { ref, compression, remaining };
  }, [mFx, mUpper, mLower]);

  const wedge = useMemo(() => {
    const ant = safeNum(wedgeAnterior);
    const post = safeNum(wedgePosterior);
    if ([ant, post].some((v) => v === null)) return null;
    if (post <= 0) return null;
    const compression = ((post - ant) / post) * 100;
    const ratio = (ant / post) * 100;
    return { compression, ratio };
  }, [wedgeAnterior, wedgePosterior]);

  const resetAll = () => {
    setAFx("");
    setAUpper("");
    setALower("");
    setMFx("");
    setMUpper("");
    setMLower("");
    setWedgeAnterior("");
    setWedgePosterior("");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-6xl grid gap-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">척추골절 추체 압박률 계산기</h1>
            <p className="text-sm md:text-base text-slate-600 mt-2">
              단순 압박골절 평가에 자주 쓰는 방식으로 추체 압박률을 계산합니다.
              임상과 연구에서 정의가 다를 수 있어, 서로 다른 계산 방식을 함께 제공합니다.
            </p>
          </div>
          <Button onClick={resetAll} variant="outline" className="rounded-2xl">
            <RotateCcw className="h-4 w-4 mr-2" /> 초기화
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <Card className="rounded-3xl shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Calculator className="h-5 w-5" /> 계산 방식 선택
              </CardTitle>
              <CardDescription>
                측정 방식에 따라 결과가 달라질 수 있습니다. 사용 중인 연구 프로토콜이나 판독 기준에 맞는 방식을 선택하세요.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={mode} onValueChange={setMode} className="w-full">
                <TabsList className="grid w-full grid-cols-3 rounded-2xl">
                  <TabsTrigger value="adjacent" className="rounded-2xl">전방 높이 기준</TabsTrigger>
                  <TabsTrigger value="middle" className="rounded-2xl">중간 높이 기준</TabsTrigger>
                  <TabsTrigger value="wedge" className="rounded-2xl">전후방 비율</TabsTrigger>
                </TabsList>

                <TabsContent value="adjacent" className="mt-6">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>골절 추체 전방 높이 (mm)</Label>
                      <Input value={aFx} onChange={(e) => setAFx(e.target.value)} placeholder="예: 14.2" />
                    </div>
                    <div className="space-y-2">
                      <Label>상위 인접 추체 전방 높이 (mm)</Label>
                      <Input value={aUpper} onChange={(e) => setAUpper(e.target.value)} placeholder="예: 23.8" />
                    </div>
                    <div className="space-y-2">
                      <Label>하위 인접 추체 전방 높이 (mm)</Label>
                      <Input value={aLower} onChange={(e) => setALower(e.target.value)} placeholder="예: 24.6" />
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl bg-white p-4 border">
                    <div className="text-sm text-slate-600">공식</div>
                    <div className="mt-2 text-sm md:text-base font-medium leading-7">
                      기준 높이 = (상위 인접 추체 높이 + 하위 인접 추체 높이) / 2
                      <br />
                      추체 압박률(%) = [(기준 높이 - 골절 추체 높이) / 기준 높이] × 100
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="middle" className="mt-6">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>골절 추체 중간 높이 (mm)</Label>
                      <Input value={mFx} onChange={(e) => setMFx(e.target.value)} placeholder="예: 11.4" />
                    </div>
                    <div className="space-y-2">
                      <Label>상위 인접 추체 중간 높이 (mm)</Label>
                      <Input value={mUpper} onChange={(e) => setMUpper(e.target.value)} placeholder="예: 21.5" />
                    </div>
                    <div className="space-y-2">
                      <Label>하위 인접 추체 중간 높이 (mm)</Label>
                      <Input value={mLower} onChange={(e) => setMLower(e.target.value)} placeholder="예: 22.1" />
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl bg-white p-4 border">
                    <div className="text-sm text-slate-600">공식</div>
                    <div className="mt-2 text-sm md:text-base font-medium leading-7">
                      기준 높이 = (상위 인접 추체 높이 + 하위 인접 추체 높이) / 2
                      <br />
                      중간부 압박률(%) = [(기준 높이 - 골절 추체 중간 높이) / 기준 높이] × 100
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="wedge" className="mt-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>골절 추체 전방 높이 (mm)</Label>
                      <Input value={wedgeAnterior} onChange={(e) => setWedgeAnterior(e.target.value)} placeholder="예: 14.2" />
                    </div>
                    <div className="space-y-2">
                      <Label>골절 추체 후방 높이 (mm)</Label>
                      <Input value={wedgePosterior} onChange={(e) => setWedgePosterior(e.target.value)} placeholder="예: 24.8" />
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl bg-white p-4 border">
                    <div className="text-sm text-slate-600">공식</div>
                    <div className="mt-2 text-sm md:text-base font-medium leading-7">
                      전방-후방 기반 압박률(%) = [(후방 높이 - 전방 높이) / 후방 높이] × 100
                      <br />
                      전방/후방 높이 비율(%) = (전방 높이 / 후방 높이) × 100
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <div className="grid gap-6">
            <Card className="rounded-3xl shadow-sm border-0">
              <CardHeader>
                <CardTitle>결과</CardTitle>
                <CardDescription>입력값이 모두 들어오면 자동 계산됩니다.</CardDescription>
              </CardHeader>
              <CardContent>
                {mode === "adjacent" && (
                  <div className="space-y-4">
                    <ResultRow label="기준 높이" value={adjacentAnterior ? `${round1(adjacentAnterior.ref)} mm` : "-"} />
                    <ResultRow label="추체 압박률" value={adjacentAnterior ? `${round1(adjacentAnterior.compression)} %` : "-"} strong />
                    <ResultRow label="잔존 높이 비율" value={adjacentAnterior ? `${round1(adjacentAnterior.remaining)} %` : "-"} />
                  </div>
                )}

                {mode === "middle" && (
                  <div className="space-y-4">
                    <ResultRow label="기준 높이" value={adjacentMiddle ? `${round1(adjacentMiddle.ref)} mm` : "-"} />
                    <ResultRow label="중간부 압박률" value={adjacentMiddle ? `${round1(adjacentMiddle.compression)} %` : "-"} strong />
                    <ResultRow label="잔존 높이 비율" value={adjacentMiddle ? `${round1(adjacentMiddle.remaining)} %` : "-"} />
                  </div>
                )}

                {mode === "wedge" && (
                  <div className="space-y-4">
                    <ResultRow label="전후방 기반 압박률" value={wedge ? `${round1(wedge.compression)} %` : "-"} strong />
                    <ResultRow label="전방/후방 높이 비율" value={wedge ? `${round1(wedge.ratio)} %` : "-"} />
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Info className="h-4 w-4" /> 사용 팁
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 leading-6 space-y-3">
                <p>
                  압박률은 연구마다 정의가 다를 수 있습니다. 일부는 인접 추체 평균 높이를 기준으로 하고,
                  일부는 같은 추체의 후방 높이를 기준으로 쐐기 변형 정도를 계산합니다.
                </p>
                <p>
                  비교 연구나 논문 작성 시에는 측정 부위 전방, 중간, 후방과 기준 추체 선택 방법을 Methods에 명확히 적는 것이 좋습니다.
                </p>
                <p>
                  방사선 사진 확대율 영향은 같은 영상 내 상대비 계산에서는 제한적이지만,
                  추체 종판 식별이 불명확한 경우 측정 오차가 커질 수 있습니다.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultRow({ label, value, strong = false }) {
  return (
    <div className="rounded-2xl border p-4 flex items-center justify-between gap-4">
      <div className="text-sm text-slate-600">{label}</div>
      <div className={strong ? "text-2xl font-semibold" : "text-lg font-medium"}>{value}</div>
    </div>
  );
}
      </script><script src="
                 [https://unpkg.com/react@18/umd/react.development.js]
      (https://unpkg.com/react@18/umd/react.development.js)"></script><script
                                                                        src="[https://unpkg.com/react-dom@18/umd/react-dom.development.js]
      (https://unpkg.com/react-dom@18/umd/react-dom.development.js)"></script>
      <script src="[https://unpkg.com/@babel/standalone/babel.min.js]
      (https://unpkg.com/@babel/standalone/babel.min.js)"></script></body>
      </html>
