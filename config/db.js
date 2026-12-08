const { sequelize } = require("../models");

const connectDatabase = async () => {
  await sequelize.authenticate();
  console.log("Koneksi database berhasil");
};

module.exports = connectDatabase;

if (require.main === module) {
  app.listen(process.env.PORT || 3000, () => console.log("Server jalan"));
}