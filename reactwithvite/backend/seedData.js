const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Faculty = require("./models/Faculty");

dotenv.config();

const facultyData = [
  { name: "Dr. Arjun Kumar", position: "HOD – CSE", experience: "18 Years", department: "CSE", image: "https://randomuser.me/api/portraits/men/11.jpg", email: "arjun.kumar@bluestone.ac.in", specialization: "Machine Learning, AI" },
  { name: "Dr. Kavitha R", position: "Professor – CSE", experience: "15 Years", department: "CSE", image: "https://randomuser.me/api/portraits/women/21.jpg", email: "kavitha.r@bluestone.ac.in", specialization: "Data Science, Algorithms" },
  { name: "Ms. Shalini B", position: "Assistant Professor – CSE", experience: "6 Years", department: "CSE", image: "https://randomuser.me/api/portraits/women/12.jpg", email: "shalini.b@bluestone.ac.in", specialization: "Software Engineering, Mobile Apps" },
  { name: "Ms. Harini S", position: "Assistant Professor – CSE", experience: "3 Years", department: "CSE", image: "https://randomuser.me/api/portraits/women/70.jpg", email: "harini.s@bluestone.ac.in", specialization: "Database Systems, Analytics" },
  { name: "Ms. Deepika T", position: "Assistant Professor – CSE", experience: "4 Years", department: "CSE", image: "https://randomuser.me/api/portraits/women/35.jpg", email: "deepika.t@bluestone.ac.in", specialization: "Blockchain Technology, Cryptocurrency" },
  { name: "Dr. Raman S", position: "Professor – CSE", experience: "12 Years", department: "CSE", image: "https://randomuser.me/api/portraits/men/25.jpg", email: "raman.s@bluestone.ac.in", specialization: "Computer Networks, Cybersecurity" },
  { name: "Mr. Vikram P", position: "Assistant Professor – CSE", experience: "5 Years", department: "CSE", image: "https://randomuser.me/api/portraits/men/33.jpg", email: "vikram.p@bluestone.ac.in", specialization: "Cloud Computing, DevOps" },
  { name: "Mr. Deepak S", position: "Assistant Professor – IT", experience: "10 Years", department: "IT", image: "https://randomuser.me/api/portraits/men/30.jpg", email: "deepak.s@bluestone.ac.in", specialization: "Web Development, Cloud Computing" },
  { name: "Mr. Saran V", position: "Assistant Professor – IT", experience: "5 Years", department: "IT", image: "https://randomuser.me/api/portraits/men/18.jpg", email: "saran.v@bluestone.ac.in", specialization: "Cybersecurity, Networks" },
  { name: "Dr. Meera K", position: "HOD – IT", experience: "16 Years", department: "IT", image: "https://randomuser.me/api/portraits/women/28.jpg", email: "meera.k@bluestone.ac.in", specialization: "Information Systems, Big Data" },
  { name: "Ms. Nisha R", position: "Assistant Professor – IT", experience: "7 Years", department: "IT", image: "https://randomuser.me/api/portraits/women/42.jpg", email: "nisha.r@bluestone.ac.in", specialization: "Mobile Computing, UI/UX" },
  { name: "Mr. Anil T", position: "Professor – IT", experience: "13 Years", department: "IT", image: "https://randomuser.me/api/portraits/men/47.jpg", email: "anil.t@bluestone.ac.in", specialization: "Software Architecture, Microservices" },
  { name: "Ms. Pooja M", position: "Assistant Professor – IT", experience: "4 Years", department: "IT", image: "https://randomuser.me/api/portraits/women/55.jpg", email: "pooja.m@bluestone.ac.in", specialization: "Digital Marketing, E-commerce" },
  { name: "Dr. Sunil G", position: "Professor – IT", experience: "14 Years", department: "IT", image: "https://randomuser.me/api/portraits/men/52.jpg", email: "sunil.g@bluestone.ac.in", specialization: "Artificial Intelligence, Machine Learning" },
  { name: "Ms. Meenakshi P", position: "Assistant Professor – ECE", experience: "8 Years", department: "ECE", image: "https://randomuser.me/api/portraits/women/45.jpg", email: "meenakshi.p@bluestone.ac.in", specialization: "Signal Processing, IoT" },
  { name: "Ms. Anitha L", position: "Assistant Professor – ECE", experience: "7 Years", department: "ECE", image: "https://randomuser.me/api/portraits/women/32.jpg", email: "anitha.l@bluestone.ac.in", specialization: "VLSI Design, Embedded Systems" },
  { name: "Mr. Vignesh P", position: "Assistant Professor – ECE", experience: "6 Years", department: "ECE", image: "https://randomuser.me/api/portraits/men/80.jpg", email: "vignesh.p@bluestone.ac.in", specialization: "Communication Systems, 5G" },
  { name: "Dr. Ramya S", position: "HOD – ECE", experience: "19 Years", department: "ECE", image: "https://randomuser.me/api/portraits/women/38.jpg", email: "ramya.s@bluestone.ac.in", specialization: "Digital Signal Processing, Image Processing" },
  { name: "Mr. Kiran K", position: "Professor – ECE", experience: "15 Years", department: "ECE", image: "https://randomuser.me/api/portraits/men/44.jpg", email: "kiran.k@bluestone.ac.in", specialization: "Microwave Engineering, Antenna Design" },
  { name: "Ms. Swathi N", position: "Assistant Professor – ECE", experience: "5 Years", department: "ECE", image: "https://randomuser.me/api/portraits/women/48.jpg", email: "swathi.n@bluestone.ac.in", specialization: "Wireless Communication, RF Design" },
  { name: "Dr. Prasad V", position: "Professor – ECE", experience: "17 Years", department: "ECE", image: "https://randomuser.me/api/portraits/men/58.jpg", email: "prasad.v@bluestone.ac.in", specialization: "Control Systems, Robotics" },
  { name: "Dr. Rajesh K", position: "HOD – Mechanical", experience: "20 Years", department: "Mechanical", image: "https://randomuser.me/api/portraits/men/2.jpg", email: "rajesh.k@bluestone.ac.in", specialization: "Thermal Engineering, CAD" },
  { name: "Dr. Suresh N", position: "Professor – Mechanical", experience: "17 Years", department: "Mechanical", image: "https://randomuser.me/api/portraits/men/43.jpg", email: "suresh.n@bluestone.ac.in", specialization: "Manufacturing, Robotics" },
  { name: "Ms. Lakshmi D", position: "Assistant Professor – Mechanical", experience: "8 Years", department: "Mechanical", image: "https://randomuser.me/api/portraits/women/22.jpg", email: "lakshmi.d@bluestone.ac.in", specialization: "Fluid Mechanics, Heat Transfer" },
  { name: "Mr. Ganesh R", position: "Professor – Mechanical", experience: "14 Years", department: "Mechanical", image: "https://randomuser.me/api/portraits/men/36.jpg", email: "ganesh.r@bluestone.ac.in", specialization: "Machine Design, Finite Element Analysis" },
  { name: "Dr. Pradeep M", position: "Professor – Mechanical", experience: "16 Years", department: "Mechanical", image: "https://randomuser.me/api/portraits/men/49.jpg", email: "pradeep.m@bluestone.ac.in", specialization: "Automotive Engineering, IC Engines" },
  { name: "Ms. Revathi K", position: "Assistant Professor – Mechanical", experience: "6 Years", department: "Mechanical", image: "https://randomuser.me/api/portraits/women/53.jpg", email: "revathi.k@bluestone.ac.in", specialization: "Materials Science, Metallurgy" },
  { name: "Mr. Naveen S", position: "Assistant Professor – Mechanical", experience: "4 Years", department: "Mechanical", image: "https://randomuser.me/api/portraits/men/61.jpg", email: "naveen.s@bluestone.ac.in", specialization: "Production Engineering, Quality Control" },
  { name: "Dr. Priya S", position: "Professor – EEE", experience: "12 Years", department: "EEE", image: "https://randomuser.me/api/portraits/women/50.jpg", email: "priya.s@bluestone.ac.in", specialization: "Power Systems, Renewable Energy" },
  { name: "Dr. Divya K", position: "Professor – EEE", experience: "14 Years", department: "EEE", image: "https://randomuser.me/api/portraits/women/60.jpg", email: "divya.k@bluestone.ac.in", specialization: "Control Systems, Automation" },
  { name: "Dr. Venkat Rao", position: "Professor – EEE", experience: "21 Years", department: "EEE", image: "https://randomuser.me/api/portraits/men/65.jpg", email: "venkat.rao@bluestone.ac.in", specialization: "Smart Grid, Electric Vehicles" },
  { name: "Dr. Madhavi P", position: "HOD – EEE", experience: "18 Years", department: "EEE", image: "https://randomuser.me/api/portraits/women/26.jpg", email: "madhavi.p@bluestone.ac.in", specialization: "Power Electronics, Motor Drives" },
  { name: "Mr. Ravi T", position: "Assistant Professor – EEE", experience: "7 Years", department: "EEE", image: "https://randomuser.me/api/portraits/men/39.jpg", email: "ravi.t@bluestone.ac.in", specialization: "Electrical Machines, Power Quality" },
  { name: "Ms. Sangeetha L", position: "Assistant Professor – EEE", experience: "5 Years", department: "EEE", image: "https://randomuser.me/api/portraits/women/41.jpg", email: "sangeetha.l@bluestone.ac.in", specialization: "High Voltage Engineering, Protection Systems" },
  { name: "Dr. Kumar M", position: "Professor – EEE", experience: "15 Years", department: "EEE", image: "https://randomuser.me/api/portraits/men/54.jpg", email: "kumar.m@bluestone.ac.in", specialization: "Renewable Energy Systems, Solar Power" },
  { name: "Mr. Arvind M", position: "Assistant Professor – Civil", experience: "9 Years", department: "Civil", image: "https://randomuser.me/api/portraits/men/51.jpg", email: "arvind.m@bluestone.ac.in", specialization: "Structural Engineering, Construction" },
  { name: "Mr. Naveen D", position: "Assistant Professor – Civil", experience: "4 Years", department: "Civil", image: "https://randomuser.me/api/portraits/men/68.jpg", email: "naveen.d@bluestone.ac.in", specialization: "Environmental Engineering" },
  { name: "Dr. Srinivas K", position: "HOD – Civil", experience: "22 Years", department: "Civil", image: "https://randomuser.me/api/portraits/men/29.jpg", email: "srinivas.k@bluestone.ac.in", specialization: "Geotechnical Engineering, Foundation Design" },
  { name: "Ms. Vasantha R", position: "Professor – Civil", experience: "16 Years", department: "Civil", image: "https://randomuser.me/api/portraits/women/34.jpg", email: "vasantha.r@bluestone.ac.in", specialization: "Transportation Engineering, Highway Design" },
  { name: "Mr. Mahesh G", position: "Assistant Professor – Civil", experience: "8 Years", department: "Civil", image: "https://randomuser.me/api/portraits/men/42.jpg", email: "mahesh.g@bluestone.ac.in", specialization: "Water Resources, Hydrology" },
  { name: "Dr. Rekha S", position: "Professor – Civil", experience: "13 Years", department: "Civil", image: "https://randomuser.me/api/portraits/women/47.jpg", email: "rekha.s@bluestone.ac.in", specialization: "Concrete Technology, Materials Testing" },
  { name: "Ms. Priyanka N", position: "Assistant Professor – Civil", experience: "6 Years", department: "Civil", image: "https://randomuser.me/api/portraits/women/56.jpg", email: "priyanka.n@bluestone.ac.in", specialization: "Urban Planning, GIS Applications" }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB Connected");

    await Faculty.deleteMany({});
    console.log("Cleared existing faculty data");

    await Faculty.insertMany(facultyData);
    console.log(`Successfully seeded ${facultyData.length} faculty members`);

    mongoose.connection.close();
    console.log("Database connection closed");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
