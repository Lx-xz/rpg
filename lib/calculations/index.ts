export type CalcArgs = {
  forca: number
  agilidade: number
  vigor: number
  intelecto: number
  cognicao: number
  vontade: number
  essencia: number
  outros?: number
}

const withOutros = (base: number, outros?: number) => base + (outros ?? 0)

export const calcVida = ({ vigor, outros }: CalcArgs) => withOutros(20 + vigor * 5, outros)

export const calcMana = ({ intelecto, essencia, outros }: CalcArgs) =>
  withOutros(5 + intelecto * 3 + essencia * 2, outros)

export const calcEsforco = ({ vigor, outros }: CalcArgs) => withOutros(5 + vigor * 4, outros)

export const calcSanidade = ({ vontade, essencia, outros }: CalcArgs) =>
  withOutros(10 + vontade * 3 + essencia * 2, outros)

export const calcEsquiva = ({ agilidade, cognicao, outros }: CalcArgs) =>
  withOutros(10 + agilidade + cognicao, outros)

export const calcBloqueio = ({ forca, vigor, outros }: CalcArgs) =>
  withOutros(10 + forca + vigor, outros)

export const calcDeslocamento = ({ agilidade, outros }: CalcArgs) =>
  withOutros(6 + agilidade * 1.5, outros)

export const calculations = {
  calcVida,
  calcMana,
  calcEsforco,
  calcSanidade,
  calcEsquiva,
  calcBloqueio,
  calcDeslocamento,
}
