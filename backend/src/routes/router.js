const router = require('express').Router();

// Middleware Cross Origin Resource Sharing
const { cors, verifyToken } = require('./auth');
router.use(cors);

// Middleware de vérification du token
router.use('/api', verifyToken);

router.use(require('./user'));
router.use(require('./group'));
router.use(require('./message'));
module.exports = router;
