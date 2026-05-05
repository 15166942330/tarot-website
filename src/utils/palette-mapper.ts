import type { ColorEntry, BrandColor, RGB } from './types'

// RGB 转 Lab 色彩空间
function rgbToLab(rgb: RGB): [number, number, number] {
  let r = rgb.r / 255
  let g = rgb.g / 255
  let b = rgb.b / 255

  // sRGB 线性化
  r = r > 0.04045 ? Math.pow((r + 0.055) / 1.055, 2.4) : r / 12.92
  g = g > 0.04045 ? Math.pow((g + 0.055) / 1.055, 2.4) : g / 12.92
  b = b > 0.04045 ? Math.pow((b + 0.055) / 1.055, 2.4) : b / 12.92

  // RGB → XYZ
  const x = (r * 0.4124564 + g * 0.3575761 + b * 0.1804375) / 0.950456
  const y = r * 0.2126729 + g * 0.7151522 + b * 0.0721750
  const z = (r * 0.0193339 + g * 0.1191920 + b * 0.9503041) / 1.088754

  // XYZ → Lab
  const fx = x > 0.008856 ? Math.cbrt(x) : 7.787 * x + 16 / 116
  const fy = y > 0.008856 ? Math.cbrt(y) : 7.787 * y + 16 / 116
  const fz = z > 0.008856 ? Math.cbrt(z) : 7.787 * z + 16 / 116

  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)]
}

// CIE76 色差
function cie76(a: [number, number, number], b: [number, number, number]): number {
  const dl = a[0] - b[0]
  const da = a[1] - b[1]
  const db = a[2] - b[2]
  return Math.sqrt(dl * dl + da * da + db * db)
}

/**
 * 将量化后的颜色列表映射到指定品牌的色板。
 * 返回带品牌色号和名称的颜色条目列表。
 */
export function mapToBrandPalette(
  colorMap: ColorEntry[],
  brandColors: BrandColor[]
): ColorEntry[] {
  // 预计算每个品牌色的 Lab 值
  const brandLabs = brandColors.map((bc) => ({
    ...bc,
    lab: rgbToLab({ r: bc.rgb[0], g: bc.rgb[1], b: bc.rgb[2] }),
  }))

  const cache = new Map<string, { code: string; name: string }>()

  return colorMap.map((entry) => {
    const key = entry.hex
    if (cache.has(key)) {
      const cached = cache.get(key)!
      return { ...entry, brandCode: cached.code, brandName: cached.name }
    }

    const entryLab = rgbToLab(entry.rgb)
    let minDist = Infinity
    let bestMatch = brandLabs[0]

    for (const bl of brandLabs) {
      const dist = cie76(entryLab, bl.lab)
      if (dist < minDist) {
        minDist = dist
        bestMatch = bl
      }
    }

    const result = { code: bestMatch.code, name: bestMatch.name }
    cache.set(key, result)
    return { ...entry, brandCode: result.code, brandName: result.name }
  })
}

/**
 * 加载品牌色板数据文件
 */
const paletteCache = new Map<string, BrandColor[]>()

export async function loadPalette(brand: string): Promise<BrandColor[]> {
  if (paletteCache.has(brand)) {
    return paletteCache.get(brand)!
  }

  let module: { colors: BrandColor[] }
  switch (brand) {
    case 'hama':
      module = await import('../data/hama-colors.json')
      break
    case 'perler':
      module = await import('../data/perler-colors.json')
      break
    case 'artkal':
      module = await import('../data/artkal-colors.json')
      break
    default:
      module = await import('../data/generic-colors.json')
  }

  paletteCache.set(brand, module.colors)
  return module.colors
}
