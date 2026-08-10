"use server";

import db from "@/prisma/database";

export async function getCteCcaRatesAction() {
  try {
    const rates = await db.cte_cca_rate.findMany({
      where: { isActive: true },
      orderBy: [{ consentType: "asc" }, { category: "asc" }],
    });
    return rates;
  } catch (error) {
    return [];
  }
}

export async function updateCteCcaRateAction(
  id: number,
  data: {
    baseAmount: number;
    perLakhAmount: number;
  }
) {
  try {
    const result = await db.cte_cca_rate.update({
      where: { id },
      data: {
        baseAmount: data.baseAmount,
        perLakhAmount: data.perLakhAmount,
      },
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("Error updating CTE/CCA rate:", error);
    return { success: false, error: "Failed to update rate" };
  }
}

export async function getCteCcaRateByTypeAndCategory(
  consentType: "CTE" | "CCA",
  category: "INDUSTRIES" | "HOTELS"
) {
  try {
    const rate = await db.cte_cca_rate.findUnique({
      where: {
        consentType_category: {
          consentType: consentType as any,
          category: category as any,
        },
      },
    });
    return rate;
  } catch (error) {
    console.error("Error fetching rate:", error);
    return null;
  }
}

export async function initializeDefaultRates() {
  try {
    const existingRates = await db.cte_cca_rate.count();
    if (existingRates > 0) {
      return { success: true, message: "Rates already initialized" };
    }

    await db.cte_cca_rate.createMany({
      data: [
        {
          consentType: "CTE",
          category: "INDUSTRIES",
          baseAmount: 5000,
          perLakhAmount: 500,
        },
        {
          consentType: "CTE",
          category: "HOTELS",
          baseAmount: 3000,
          perLakhAmount: 300,
        },
        {
          consentType: "CCA",
          category: "INDUSTRIES",
          baseAmount: 8000,
          perLakhAmount: 750,
        },
        {
          consentType: "CCA",
          category: "HOTELS",
          baseAmount: 5000,
          perLakhAmount: 450,
        },
      ],
    });

    return { success: true, message: "Default rates initialized" };
  } catch (error) {
    console.error("Error initializing default rates:", error);
    return { success: false, error: "Failed to initialize rates" };
  }
}
