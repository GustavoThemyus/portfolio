// Draws a light Ionic column (volute capital, fluted shaft, moulded base) on black,
// sized to the given box; meant to be fed into AsciiArt's `draw`.
export function drawIonicColumn(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const cx = w / 2
  const shaftW = w * 0.46
  const capH = Math.min(h * 0.12, w * 0.55)
  const baseH = Math.min(h * 0.07, w * 0.35)
  const shaftTop = capH
  const shaftBottom = h - baseH

  // shaft: rounded light with darker flutes
  const grad = ctx.createLinearGradient(cx - shaftW / 2, 0, cx + shaftW / 2, 0)
  grad.addColorStop(0, "#5a5a5a")
  grad.addColorStop(0.35, "#e8e8e8")
  grad.addColorStop(0.6, "#cfcfcf")
  grad.addColorStop(1, "#4a4a4a")
  ctx.fillStyle = grad
  ctx.fillRect(cx - shaftW / 2, shaftTop, shaftW, shaftBottom - shaftTop)

  const flutes = 6
  ctx.fillStyle = "rgba(0,0,0,0.45)"
  for (let i = 1; i < flutes; i++) {
    const x = cx - shaftW / 2 + (shaftW / flutes) * i
    ctx.fillRect(x - shaftW * 0.025, shaftTop + capH * 0.2, shaftW * 0.05, shaftBottom - shaftTop - capH * 0.4)
  }

  // capital: abacus + echinus + two volutes
  ctx.fillStyle = "#f0f0f0"
  const abacusW = w * 0.92
  ctx.fillRect(cx - abacusW / 2, 0, abacusW, capH * 0.22)
  ctx.fillStyle = "#d8d8d8"
  ctx.fillRect(cx - shaftW * 0.65, capH * 0.22, shaftW * 1.3, capH * 0.45)

  const r = Math.min(capH * 0.42, w * 0.2)
  for (const side of [-1, 1]) {
    const vx = cx + side * (abacusW / 2 - r)
    const vy = capH * 0.55
    ctx.fillStyle = "#f2f2f2"
    ctx.beginPath()
    ctx.arc(vx, vy, r, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = "#3a3a3a"
    ctx.beginPath()
    ctx.arc(vx, vy, r * 0.62, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = "#e0e0e0"
    ctx.beginPath()
    ctx.arc(vx, vy, r * 0.3, 0, Math.PI * 2)
    ctx.fill()
  }

  // neck ring under the capital
  ctx.fillStyle = "#bdbdbd"
  ctx.fillRect(cx - shaftW * 0.55, capH * 0.95, shaftW * 1.1, capH * 0.12)

  // base: torus, scotia, plinth
  ctx.fillStyle = "#d6d6d6"
  ctx.fillRect(cx - shaftW * 0.62, shaftBottom, shaftW * 1.24, baseH * 0.3)
  ctx.fillStyle = "#8a8a8a"
  ctx.fillRect(cx - shaftW * 0.56, shaftBottom + baseH * 0.3, shaftW * 1.12, baseH * 0.15)
  ctx.fillStyle = "#e4e4e4"
  ctx.fillRect(cx - shaftW * 0.72, shaftBottom + baseH * 0.45, shaftW * 1.44, baseH * 0.25)
  ctx.fillStyle = "#c4c4c4"
  ctx.fillRect(cx - w * 0.45, shaftBottom + baseH * 0.7, w * 0.9, baseH * 0.3)
}
