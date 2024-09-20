const express = require("express");
const router = express.Router();
const {getSellers, getOneSeller, createSeller, updateSeller, deleteSeller} = require("../controllers/sellersController.js");

router.get('sellers', getSellers);
router.get('sellers/:id', getOneSeller);
router.post('/sellers', createSeller);
router.put('/sellers/:id', updateSeller);
router.delete('/sellers/:id', deleteSeller);

module.exports = router;

