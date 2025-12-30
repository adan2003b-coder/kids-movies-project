const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');

// ✅ الأفلام الأساسية
router.get('/', movieController.getMovies);                      // جلب جميع الأفلام
router.get('/get-by-name/:name', movieController.getMovieByName); // جلب فلم حسب اسمه
router.get('/search', movieController.searchMovieByName);        // البحث عن فلم بالاسم
router.get('/ages', movieController.getAllAges);                 // جلب الأعمار
router.get('/categories', movieController.getAllCategories);     // جلب التصنيفات

// ✅ CRUD
router.post('/add', movieController.addMovie);                   // إضافة فلم
router.put('/update/:id', movieController.updateMovie);          // تعديل فلم
router.delete('/delete/:id', movieController.deleteMovie);       // حذف فلم

// ✅ الإحصائيات للمدير
router.get('/stats', movieController.getStats);                  // إحصائيات كاملة (عدد الأفلام، المفضلة، الأكثر مشاهدة...)
                                                               
// ✅ زيادة عدد المشاهدات
router.post('/increment-views/:id', movieController.incrementViews);

router.get("/favorites/users/:movieId", movieController.getFavoriteUsers);

module.exports = router;
