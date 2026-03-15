import { Router, type IRouter } from "express";
import healthRouter from "./health";
import propertiesRouter from "./properties";
import bookingsRouter from "./bookings";
import paymentsRouter from "./payments";
import usersRouter from "./users";
import seedRouter from "./seed";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/properties", propertiesRouter);
router.use("/bookings", bookingsRouter);
router.use("/payments", paymentsRouter);
router.use("/users", usersRouter);
router.use("/seed", seedRouter);

export default router;
