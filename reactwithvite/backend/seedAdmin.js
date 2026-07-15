const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB Connected");

    const hashedPassword = await bcrypt.hash("surya@123", 10);
    
    await User.findOneAndUpdate(
      { email: "suryasekar626@gmail.com" },
      {
        name: "Admin",
        email: "suryasekar626@gmail.com",
        password: hashedPassword,
        role: "admin",
        status: "Active",
        joinDate: new Date().toISOString().split('T')[0]
      },
      { upsert: true, new: true }
    );

    console.log("Admin user created successfully");
    mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding admin:", error);
    process.exit(1);
  }
};

seedAdmin();
