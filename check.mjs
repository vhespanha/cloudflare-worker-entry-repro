// Prints what the same Worker reports in dev and in a production preview, for each entry.
import { createBuilder, createServer, preview } from 'vite';

const read = async (server) => {
  const url = server.resolvedUrls.local[0];
  const text = await (await fetch(url)).text();
  await server.close();
  return text.trim();
};

for (const entry of ['', 'file', 'virtual']) {
  process.env.ENTRY = entry;
  const label = (entry || 'default').padEnd(8);

  const dev = await createServer({ logLevel: 'error', server: { port: 0 } });
  await dev.listen();
  console.log(label, 'dev     ', await read(dev));

  const builder = await createBuilder({ logLevel: 'error' });
  await builder.buildApp();
  const prod = await preview({ logLevel: 'error', preview: { port: 0 } });
  console.log(label, 'preview ', await read(prod));
}
process.exit(0);
