const router = require("express").Router();
const auth = require("../middleware/auth");
const transactionController = require("../controllers/transactionController");

router.use(auth);

// AGGREGATION - Summary totals (must be placed before "/:id")
router.get("/summary", transactionController.summary);

// READ - Get paginated transactions
router.get("/", transactionController.list);

// CREATE - Add new transaction
router.post("/", transactionController.create);

// READ - Get one transaction by ID
router.get("/:id", transactionController.one);

// UPDATE - Update transaction by ID
router.put("/:id", transactionController.update);

// DELETE - Delete transaction by ID
router.delete("/:id", transactionController.remove);

module.exports = router;
