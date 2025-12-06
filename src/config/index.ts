import dotenv from "dotenv";

// dotenv লোড করা
dotenv.config();

const config = {
  connection_str: process.env.CONNECTION_STR,
  port: process.env.PORT,
  jwtSecret: process.env.JWT_SECRET,
};

// এক্সপোর্ট করা
export default config;
