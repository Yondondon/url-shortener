import {UrlService} from "../services/url.service.js";
import {FastifyInstance} from 'fastify';

const urlService = new UrlService();

export const urlRoutes = async (fastify: FastifyInstance) => {
  fastify.get('/', async () => {
    return 'Hello! It\'s url shortener app';
  });

  fastify.post('/shorten', {
    schema: {
      body: {
        type: 'object',
        required: ['url'],
        properties: {
          url: {type: 'string', format: 'uri'},
        }
      }
    }
  }, async (req, reply) => {
    const {url} = req.body as { url: string };
    const shortUrl = await urlService.shortenUrl(url);
    return {shortUrl};
  });

  fastify.get('/:code', async (request, reply) => {
    const {code} = request.params as { code: string };
    const originalUrl = await urlService.getOriginUrl(code);

    if (!originalUrl) {
      return reply.code(404).send({
        success: false,
        message: 'Url not found'
      });
    }

    return reply.redirect(originalUrl, 301);
  });
}