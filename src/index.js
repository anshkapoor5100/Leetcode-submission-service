const app = require('./app');
const fastify = require('fastify')({ logger: true }) // calling the fastify constructor

fastify.register(app);
const PORT = 3000;
fastify.listen({ port: PORT }, (err) => {
  if (err) {
    fastify.log.error(err)
    process.exit(1)
  }
})