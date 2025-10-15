const mongoose = require('mongoose');

const connectDb = async function () {
  try {
    await mongoose.connect(process.env.DB_CONN_STR);
    console.log('Mongodb connected');
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

module.exports = connectDb;
