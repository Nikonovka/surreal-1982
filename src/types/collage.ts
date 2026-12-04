export interface CollageTextPart {
  text: string
  bold?: boolean
}

export interface CollageContentBlock {
  heading?: string
  paragraphs: CollageTextPart[][]
}

export interface Collage {
  id: number
  slug: string
  title: string
  price: number

  archiveImage: string
  detailImage: string
  imageWidth?: string

  details: {
    size: string
    year: number
    location: string
    source: string
    photoCredit: string
    publisher: string
  }

  contentBlocks: CollageContentBlock[]
}