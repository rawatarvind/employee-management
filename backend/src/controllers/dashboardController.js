import * as dashboardService from "../services/dashboardService.js";
import { successResponse } from "../utils/response.js";

export const getStats = async (req, res, next) => {
  try {
    const data = await dashboardService.getDashboardData();

    return successResponse(
      res,
      data,
      "Dashboard stats fetched successfully"
    );
  } catch (err) {
    next(err);
  }
};
