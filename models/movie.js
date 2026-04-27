import { DataTypes } from "sequelize";
import db from "./db.js";

const Movie = db.define("Movie", {
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  director: {
    type: DataTypes.STRING
  },
  year: {
    type: DataTypes.INTEGER
  }
});

export default Movie;