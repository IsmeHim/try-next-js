import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

// ป้องกันเปิดหลาย connection ตอน dev/hot-reload:
if (!global._mongoose) {
    global._mongoose = {conn: null, promise: null};
}

export async function dbConnect(){
    if(global._mongoose.conn){
        console.log("✅ MongoDB: ใช้ connection เดิมแล้ว");
        return global._mongoose.conn;
    } 

    if(!global._mongoose.promise) {
        console.log("🔄 MongoDB: กำลังสร้าง connection ใหม่...");
        global._mongoose.promise = mongoose.connect(MONGODB_URI, {
            bufferCommands: false,
        }).then((mongoose) => {
            console.log("✅ MongoDB: เชื่อมต่อสำเร็จ!");
            return mongoose;
        }).catch((error) => {
            console.error("❌ MongoDB: เชื่อมต่อไม่สำเร็จ!", error);
            throw error;
        });
    }

    global._mongoose.conn = await global._mongoose.promise;
    return global._mongoose.conn;
}