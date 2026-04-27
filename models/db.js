import { Sequelize } from "sequelize";

const db = new Sequelize({
  dialect: "sqlite",
  storage: "movies.sqlite"
});

async function init() {
  await db.sync();
}

init();

export default db;