import { describe, expect, it } from 'vitest'
import { compareTr, matchScore, normalizeTr, slugifyTr } from '../../utils/text'

describe('Türkçe metin yardımcıları', () => {
  it('normalizeTr Türkçe karakterleri ve büyük harfi sadeleştirir', () => {
    expect(normalizeTr('SUÇ ve CEZA')).toBe('suc ve ceza')
    expect(normalizeTr('İnsan Neyle Yaşar?')).toBe('insan neyle yasar')
    expect(normalizeTr('Dorian Gray’in Portresi')).toBe('dorian grayin portresi')
  })
  it('slugifyTr URL dostu slug üretir', () => {
    expect(slugifyTr('Kürk Mantolu Madonna')).toBe('kurk-mantolu-madonna')
    expect(slugifyTr('  Çağdaş Dünya Edebiyatı ')).toBe('cagdas-dunya-edebiyati')
  })
  it('compareTr Türk alfabesine göre sıralar', () => {
    expect(['Zeki', 'Çiçek', 'Cem'].sort(compareTr)).toEqual(['Cem', 'Çiçek', 'Zeki'])
  })
  it('matchScore başlangıç eşleşmesini daha yüksek puanlar', () => {
    expect(matchScore('Suç ve Ceza', 'suc')).toBeGreaterThan(matchScore('Babalar ve Oğullar', 'ogul'))
    expect(matchScore('Martin Eden', 'xyz')).toBe(0)
  })
})
