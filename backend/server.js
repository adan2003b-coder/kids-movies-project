const app = require('./app');
const dotenv = require('dotenv');
dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
const cron = require('node-cron');
const { sendMovieRecommendations } = require('./controllers/suggestionController');

cron.schedule('0 9 * * *', () => {
  sendMovieRecommendations({ body: {} }, { send: () => {}, status: () => ({ send: () => {} }) });
  console.log("⏰ Recommendation job ran");
});
