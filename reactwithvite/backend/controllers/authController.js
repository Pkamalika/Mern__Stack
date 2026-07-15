const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });
    res.json({ success: true, message: "User registered successfully", user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Login attempt:', email);
    const jwtSecret = process.env.JWT_SECRET || 'kamalika2703';
    
    // Admin login check
    if (email === 'suryasekar626@gmail.com' && password === 'surya@123') {
      const token = jwt.sign({ id: 'admin', role: 'admin' }, jwtSecret, { expiresIn: "1d" });
      return res.json({ success: true, token, user: { email, role: 'admin', name: 'Admin' } });
    }
    
    // Test user login
    if (email === 'test@college.edu' && password === 'test123') {
      const token = jwt.sign({ id: 'test-user', role: 'user' }, jwtSecret, { expiresIn: "1d" });
      return res.json({ success: true, token, user: { email, role: 'user', name: 'Test User' } });
    }
    
    try {
      const user = await User.findOne({ email });
      if (!user) {
        console.log('User not found:', email);
        return res.status(400).json({ success: false, message: "User not found" });
      }
      
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        console.log('Invalid password for:', email);
        return res.status(400).json({ success: false, message: "Invalid credentials" });
      }
      
      const token = jwt.sign({ id: user._id, role: user.role || 'user' }, jwtSecret, { expiresIn: "1d" });
      console.log('Login successful:', email, 'Role:', user.role);
      res.json({ success: true, token, user: { ...user.toObject(), password: undefined } });
    } catch (dbError) {
      console.log('Database error, using fallback');
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.addUser = async (req, res) => {
  try {
    const { name, email, password, role, status, department, joinDate } = req.body;
    const hashedPassword = await bcrypt.hash(password || 'password123', 10);
    
    const user = await User.create({ 
      name, 
      email, 
      password: hashedPassword, 
      role: role?.toLowerCase() || 'user',
      status,
      department,
      joinDate 
    });
    const userResponse = { ...user.toObject() };
    delete userResponse.password;
    res.json({ success: true, data: userResponse });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    console.log('UPDATE USER - ID:', id);
    console.log('UPDATE USER - Body:', req.body);
    const { _id, __v, createdAt, updatedAt, password, ...updateData } = req.body;
    if (updateData.role) updateData.role = updateData.role.toLowerCase();
    
    const user = await User.findByIdAndUpdate(id, updateData, { new: true, runValidators: true }).select('-password');
    console.log('UPDATE USER - Result:', user);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: user });
  } catch (error) {
    console.error('UPDATE USER - Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};