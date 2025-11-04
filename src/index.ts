import app from "./app";
import { logger } from "./utils/logger";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  logger.debug(`🚀 Jewelry Backend Server running on port ${PORT}`);
  logger.debug(`📍 Health check: http://localhost:${PORT}/health`);
  logger.debug(`🔗 API endpoint: http://localhost:${PORT}/api`);
});
