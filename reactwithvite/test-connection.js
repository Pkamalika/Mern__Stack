// Simple test script to check frontend-backend connection
const testConnection = async () => {
  try {
    console.log('Testing backend connection...');
    
    // Test the backend test endpoint
    const response = await fetch('http://localhost:5000/api/test');
    const data = await response.json();
    
    console.log('✅ Backend connection successful!');
    console.log('Response:', data);
    
    // Test auth endpoint
    const authTest = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@test.com', password: 'test' })
    });
    
    console.log('Auth endpoint status:', authTest.status);
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
  }
};

testConnection();