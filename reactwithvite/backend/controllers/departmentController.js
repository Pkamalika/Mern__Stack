const Department = require("../models/Departments");

exports.getDepartments = async (req, res) => {
  try {
    const data = await Department.find();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.addDepartment = async (req, res) => {
  try {
    const dept = await Department.create(req.body);
    res.json({ success: true, data: dept });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateDepartment = async (req, res) => {
  try {
    console.log('\n=== UPDATE DEPARTMENT ===');
    console.log('ID:', req.params.id);
    console.log('Original Body:', JSON.stringify(req.body, null, 2));
    
    const { _id, __v, createdAt, updatedAt, ...updateData } = req.body;
    console.log('Update Data (cleaned):', JSON.stringify(updateData, null, 2));
    
    const oldDept = await Department.findById(req.params.id);
    console.log('Before Update:', JSON.stringify(oldDept, null, 2));
    
    const dept = await Department.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    console.log('After Update:', JSON.stringify(dept, null, 2));
    console.log('=========================\n');
    
    if (!dept) return res.status(404).json({ success: false, message: "Department not found" });
    res.json({ success: true, data: dept });
  } catch (error) {
    console.error('UPDATE DEPARTMENT - Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteDepartment = async (req, res) => {
  try {
    const dept = await Department.findByIdAndDelete(req.params.id);
    if (!dept) return res.status(404).json({ success: false, message: "Department not found" });
    res.json({ success: true, message: "Department deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};