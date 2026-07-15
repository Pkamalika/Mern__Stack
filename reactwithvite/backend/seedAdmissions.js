const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Admission = require("./models/Admission");

dotenv.config();

const admissionsData = [
  { name: "Rahul Sharma", email: "rahul.sharma@email.com", phone: "+91-9876543210", course: "Computer Science Engineering", status: "Approved", appliedDate: "2024-01-15", score: 92 },
  { name: "Priya Patel", email: "priya.patel@email.com", phone: "+91-9876543211", course: "Information Technology", status: "Approved", appliedDate: "2024-01-16", score: 88 },
  { name: "Amit Kumar", email: "amit.kumar@email.com", phone: "+91-9876543212", course: "Mechanical Engineering", status: "Pending", appliedDate: "2024-01-17", score: 85 },
  { name: "Sneha Reddy", email: "sneha.reddy@email.com", phone: "+91-9876543213", course: "Electronics & Communication", status: "Approved", appliedDate: "2024-01-18", score: 90 },
  { name: "Vikram Singh", email: "vikram.singh@email.com", phone: "+91-9876543214", course: "Civil Engineering", status: "Rejected", appliedDate: "2024-01-19", score: 65 },
  { name: "Anjali Verma", email: "anjali.verma@email.com", phone: "+91-9876543215", course: "Electrical & Electronics Engineering", status: "Approved", appliedDate: "2024-01-20", score: 87 },
  { name: "Karthik Rao", email: "karthik.rao@email.com", phone: "+91-9876543216", course: "Artificial Intelligence & Data Science", status: "Approved", appliedDate: "2024-01-21", score: 95 },
  { name: "Divya Nair", email: "divya.nair@email.com", phone: "+91-9876543217", course: "Cyber Security", status: "Pending", appliedDate: "2024-01-22", score: 89 },
  { name: "Rohan Gupta", email: "rohan.gupta@email.com", phone: "+91-9876543218", course: "Aerospace Engineering", status: "Approved", appliedDate: "2024-01-23", score: 93 },
  { name: "Meera Iyer", email: "meera.iyer@email.com", phone: "+91-9876543219", course: "Biomedical Engineering", status: "Approved", appliedDate: "2024-01-24", score: 91 }
];

const seedAdmissions = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB Connected");

    await Admission.deleteMany({});
    console.log("Cleared existing admissions");

    await Admission.insertMany(admissionsData);
    console.log(`Successfully seeded ${admissionsData.length} admissions`);

    mongoose.connection.close();
    console.log("Database connection closed");
  } catch (error) {
    console.error("Error seeding admissions:", error);
    process.exit(1);
  }
};

seedAdmissions();
