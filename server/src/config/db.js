const dns = require("dns");
const mongoose = require("mongoose");

const isSrvDnsError = (error) =>
  error?.syscall === "querySrv" &&
  ["ECONNREFUSED", "ETIMEOUT", "ENOTFOUND", "ESERVFAIL"].includes(error?.code);

const connectMongo = async (uri = process.env.MONGO_URL) => {
  try {
    return await mongoose.connect(uri);
  } catch (error) {
    if (
      typeof uri === "string" &&
      uri.startsWith("mongodb+srv://") &&
      isSrvDnsError(error)
    ) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
      return await mongoose.connect(uri);
    }
    throw error;
  }
};

const connectDB = async () => {
  try {
    await connectMongo();
    console.log("mongodb connected");
  } catch (error) {
    console.log("error in connecting mongodb", error);
  }
};

connectDB.connectMongo = connectMongo;

module.exports = connectDB;
