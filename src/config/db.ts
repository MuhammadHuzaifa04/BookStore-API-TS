import mongoose from 'mongoose'; //?
export const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log('db connected successfully');
  } catch (error) {
    console.log('Error connecting db', error);
    process.exit(1); //?
  }
};
