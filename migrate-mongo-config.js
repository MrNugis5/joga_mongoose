const dotenv = require("dotenv")
dotenv.config();

const config = {
    mongodb: {
      url: process.env.MONGODB_URI,
      options: {} 
    },
    
    migrationsDir: "migrations",
    changelogCollectionName: "changelog",
    migrationFileExtension: ".js",
    useFileHash: false,
    moduleSystem: "common.js"
    
  };


module.exports = config;
