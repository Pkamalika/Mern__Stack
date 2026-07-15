const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Department = require("./models/Departments");

dotenv.config();

const departmentsData = [
  { name: "Computer Science Engineering (CSE)", description: "Comprehensive program covering AI, Machine Learning, Software Engineering, and Cyber Security. Students gain hands-on experience with cutting-edge technologies and industry-standard practices.", icon: "💻", students: "800+", faculty: "25", placement: "98%" },
  { name: "Information Technology (IT)", description: "Focus on modern IT infrastructure including Networking, Cloud Computing, Database Management, and DevOps practices. Prepares students for the digital transformation era.", icon: "🌐", students: "600+", faculty: "20", placement: "96%" },
  { name: "Artificial Intelligence & Data Science", description: "Advanced program in Data Analytics, Neural Networks, Deep Learning, and Machine Learning algorithms. Students work on real-world AI projects and research.", icon: "🤖", students: "400+", faculty: "18", placement: "99%" },
  { name: "Electronics & Communication", description: "Specialization in IoT, VLSI Design, Embedded Systems, and Communication Technologies. Strong emphasis on practical learning and innovation.", icon: "📡", students: "500+", faculty: "22", placement: "94%" },
  { name: "Electrical & Electronics Engineering", description: "Comprehensive study of Power Systems, Electric Machines, Renewable Energy, and Smart Grid Technologies. Focus on sustainable energy solutions.", icon: "⚡", students: "450+", faculty: "19", placement: "92%" },
  { name: "Mechanical Engineering", description: "Traditional yet modern approach covering Automobile Engineering, Robotics, Manufacturing Technology, and Industrial Automation.", icon: "⚙️", students: "700+", faculty: "28", placement: "90%" },
  { name: "Civil Engineering", description: "Focus on Construction Technology, Structural Analysis, Environmental Engineering, and Smart City Development. Emphasis on sustainable construction practices.", icon: "🏗️", students: "550+", faculty: "24", placement: "88%" },
  { name: "Biomedical Engineering", description: "Interdisciplinary program combining Medical Devices, Biomechanics, Medical Imaging, and Healthcare Technology. Strong industry partnerships with hospitals.", icon: "🏥", students: "300+", faculty: "15", placement: "95%" },
  { name: "Aerospace Engineering", description: "Specialized program in Aircraft Design, Flight Mechanics, Propulsion Systems, and Space Technology. State-of-the-art wind tunnel and simulation labs.", icon: "✈️", students: "250+", faculty: "12", placement: "97%" },
  { name: "Cyber Security", description: "Advanced program in Ethical Hacking, Digital Forensics, Network Security, and Information Assurance. Hands-on training in cybersecurity tools and techniques.", icon: "🔒", students: "350+", faculty: "16", placement: "100%" },
  { name: "Chemical Engineering", description: "Comprehensive study of Process Engineering, Petrochemicals, Environmental Technology, and Industrial Chemistry. Focus on sustainable chemical processes.", icon: "🧪", students: "400+", faculty: "18", placement: "93%" },
  { name: "Agricultural Engineering", description: "Modern approach to Farm Mechanization, Irrigation Systems, Food Processing Technology, and Precision Agriculture with IoT integration.", icon: "🌱", students: "300+", faculty: "14", placement: "89%" },
  { name: "Industrial Engineering", description: "Focus on Operations Research, Supply Chain Management, Quality Control, and Lean Manufacturing. Emphasis on process optimization and efficiency.", icon: "🏭", students: "450+", faculty: "20", placement: "91%" },
  { name: "Marine Engineering", description: "Specialized program in Ship Design, Naval Architecture, Ocean Engineering, and Maritime Technology. Strong industry partnerships with shipping companies.", icon: "🌊", students: "200+", faculty: "12", placement: "96%" },
  { name: "Petroleum Engineering", description: "Advanced study of Oil & Gas Exploration, Drilling Technology, Reservoir Engineering, and Energy Management. Focus on sustainable energy extraction methods.", icon: "⛽", students: "180+", faculty: "10", placement: "98%" },
  { name: "Textile Engineering", description: "Comprehensive program in Fiber Technology, Fabric Manufacturing, Textile Chemistry, and Fashion Technology. Modern labs with latest textile machinery.", icon: "🧵", students: "220+", faculty: "13", placement: "87%" }
];

const seedDepartments = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB Connected");

    await Department.deleteMany({});
    console.log("Cleared existing departments");

    await Department.insertMany(departmentsData);
    console.log(`Successfully seeded ${departmentsData.length} departments`);

    mongoose.connection.close();
    console.log("Database connection closed");
  } catch (error) {
    console.error("Error seeding departments:", error);
    process.exit(1);
  }
};

seedDepartments();
