const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

const createTestUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB Connected");

    const hashedPassword = await bcrypt.hash("test123", 10);
    
    await User.findOneAndUpdate(
      { email: "test@college.edu" },
      {
        name: "Test User",
        email: "test@college.edu",
        password: hashedPassword,
        role: "user",
        status: "Active",
        joinDate: new Date().toISOString().split('T')[0]
      },
      { upsert: true, new: true }
    );

    console.log("Test user created:");
    console.log("Email: test@college.edu");
    console.log("Password: test123");
    mongoose.connection.close();
  } catch (error) {
    console.error("Error creating test user:", error);
    process.exit(1);
  }
};

createTestUser();