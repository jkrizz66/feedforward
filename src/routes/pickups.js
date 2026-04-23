const express = require('express');
const router = express.Router();
const { db } = require('../firebaseAdmin');

console.log("🔥 NEW CLEAN PICKUPS FILE RUNNING");

router.post('/', async (req, res) => {
    console.log("🚀 POST /api/pickups HIT");
    try {
        const { pickupId } = req.body || {};

        if (!pickupId) {
            return res.status(400).json({
                success: false,
                message: "pickupId is required"
            });
        }

        const pickupDoc = await db.collection('pickups').doc(pickupId).get();
        const pickup = pickupDoc.data();

        if (!pickup) {
            return res.status(404).json({
                success: false,
                message: "Pickup not found"
            });
        }

        res.json({
            success: true,
            message: "Pickup fetched successfully"
        });

    } catch (e) {
        res.status(500).json({
            success: false,
            message: e.message
        });
    }
});

module.exports = router;