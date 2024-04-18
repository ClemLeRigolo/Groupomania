const router = require('express').Router();

// Middleware Cross Origin Resource Sharing
const { cors } = require('./auth');
router.use(cors);

router.use(require('./user'));
router.use(require('./group'));
router.use(require('./message'));
module.exports = router;
