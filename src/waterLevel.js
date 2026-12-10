// seconds: 経過秒数 / periodSeconds: 満水までの秒数
// 0 → 満水 → 0 を繰り返す
export function waterLevel(seconds, periodSeconds) {
  const cycle = periodSeconds * 2;
  const t = seconds % cycle;
  return t <= periodSeconds ? t / periodSeconds : 2 - t / periodSeconds;
}
