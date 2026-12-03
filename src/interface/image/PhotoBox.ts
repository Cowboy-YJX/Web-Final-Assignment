interface ImgAttrib {
  img: HTMLImageElement
  x: number
  y: number
}

export default interface PhotoBox {
  img_total: number
  row_max: number
  line_max: number
  img_width: number
  img_height: number
  img_margin: number
  total_width: number
  total_height: number
  img_radius: number
  img_data: ImgAttrib[]
  if_movable: boolean
}
