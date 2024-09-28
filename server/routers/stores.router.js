const express = require("express");
const router = express.Router();
const {createStore, getAllStores, getOneStore, updateStore, deleteStore} = require("../controllers/storesController.js");

router.post('/stores', createStore);
router.get('/stores', getAllStores);
router.get('/stores/:store_id', getOneStore);
router.put('/stores/:store_id', updateStore);
router.delete('/stores/:store_id', deleteStore);

module.exports = router;