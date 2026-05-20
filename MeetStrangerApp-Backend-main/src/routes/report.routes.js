const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth.middleware');
const matchingService = require('../services/matching.service');

// POST /api/chat/rooms/:id/report
router.post('/:id/report', authenticateToken, async (req, res) => {
  try {
    const { id: roomId } = req.params;
    const { reason, reportedUserId } = req.body;
    const reporterId = req.user.userId;

    if (!reason) {
      return res.status(400).json({ success: false, message: 'Reason is required' });
    }

    // Validate user is participant of the room
    const room = matchingService.getRoom(roomId);
    if (!room || (room.user1Id !== reporterId && room.user2Id !== reporterId)) {
      return res.status(403).json({ success: false, message: 'Not authorized to report in this room' });
    }

    // Log structured report (Phase 1 - logging only)
    console.log(JSON.stringify({
      type: 'USER_REPORT',
      roomId,
      reporterId,
      reportedUserId: reportedUserId || null,
      reason,
      timestamp: new Date().toISOString()
    }));

    return res.json({ success: true, message: 'Report submitted successfully' });
  } catch (error) {
    console.error('Report error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

module.exports = router;
