import {prisma} from "../lib/prisma.js";
import {sqids} from "../lib/sqids.js";
import {UrlsModel} from "../generated/prisma/models/Urls.js";

export class UrlService {
  async shortenUrl(url: string): Promise<string> {
    const newUrl: UrlsModel = await prisma.urls.create({
      data: {
        original_url: url
      }
    })

    const hash = sqids.encode([newUrl.id])

    return `http://localhost:8080/${hash}`
  }

  async getOriginUrl(code: string): Promise<string | null> {
    const decodedId = sqids.decode(code)
    if (!decodedId.length) {
      return null
    }

    const urlItem: UrlsModel | null = await prisma.urls.findFirst({
      where: {id: decodedId[0]}
    })

    return urlItem?.original_url || null
  }
}