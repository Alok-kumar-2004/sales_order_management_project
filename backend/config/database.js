const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://singhalokkumar608_db_user:ZpJH49UwI9IF54p5@clustererpproject.0blwxgh.mongodb.net/?retryWrites=true&w=majority&appName=ClusterERPProject');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
