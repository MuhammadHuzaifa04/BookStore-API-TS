import express from 'express';
import router from './routes/book.route'; //model will also inherit with it.

const app = express();

app.use(express.json());

app.use('/api', router); // that's why we gave bookRoutes in import to use it here.
app.get('/', (req, res) => {
  console.log('kkkkkk');
  return res.status(200).json({});
});

export default app;
