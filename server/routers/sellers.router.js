const express = require("express");
const router = express.Router();
const {getAllSellers, getOneSeller, createSeller, updateSeller, deleteSeller} = require("../controllers/sellersController.js");

router.get('sellers', getAllSellers);
router.get('sellers/:id', getOneSeller);
router.post('/sellers', createSeller);
router.put('/sellers/:id', updateSeller);
router.delete('/sellers/:id', deleteSeller);

module.exports = router;

