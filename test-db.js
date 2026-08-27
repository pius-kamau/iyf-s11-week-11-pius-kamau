const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
    console.log('🔍 Testing MongoDB connection...');
    console.log('📡 Connecting to MongoDB Atlas...');
    
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected successfully!');
        console.log(`📊 Database: ${conn.connection.name}`);
        console.log(`🌐 Host: ${conn.connection.host}`);
        console.log(`🔗 Connection state: ${conn.connection.readyState}`);
        
        await mongoose.disconnect();
        console.log('👋 Disconnected');
        return true;
    } catch (error) {
        console.error('❌ Error:', error.message);
        console.log('\n💡 Troubleshooting:');
        console.log('1. Check if IP is whitelisted in MongoDB Atlas');
        console.log('2. Verify username and password are correct');
        console.log('3. Ensure cluster is active (not paused)');
        return false;
    }
}

testConnection();
