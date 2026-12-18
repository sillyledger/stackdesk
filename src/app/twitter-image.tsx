import { ogSize, renderOgImage } from './lib/ogImage'

export const alt = 'Stackdesk: A hand-picked directory of software tools'
export const size = ogSize
export const contentType = 'image/png'

export default async function Image() {
  return renderOgImage()
}
