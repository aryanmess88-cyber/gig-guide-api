const express = require('express');
const checkToken = require('../middleware/checkToken');
const gig = require('../controllers/gigController');

const router = express.Router();

// JWT is required for all 10 routes below
router.use(checkToken);

router.get('/venues', gig.listVenues);
router.get('/performers', gig.listPerformers);
router.get('/concerts', gig.listConcerts);

// chained routes: one path, several methods
router.route('/venues/:id')
  .get(gig.getVenue)
  .put(gig.updateVenue);

router.route('/performers/:id')
  .get(gig.getPerformer)
  .delete(gig.deletePerformer);

router.route('/concerts/:id')
  .get(gig.getConcert)
  .put(gig.updateConcert)
  .delete(gig.deleteConcert);

module.exports = router;
