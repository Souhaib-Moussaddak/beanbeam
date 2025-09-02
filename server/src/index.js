import 'dotenv/config';
import { createApp } from './app.js';
import { connectDB } from './lib/db.js';

const PORT = Number(process.env.PORT || 3000);

async function main() {
  await connectDB();
  const app = createApp();
  app.listen(PORT, () => console.log(`BeanBeam API listening on http://localhost:${PORT}`));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
