import { prisma } from "@/lib/prisma";
import { getCurrentUser, type SessionUser } from "@/lib/auth";
import type { CalculatorResult } from "@/types/calculator";

const DEFAULT_GOALS = {
  calorieGoal: 2200,
  proteinGoalG: 130,
  carbsGoalG: 250,
  fatGoalG: 70,
  waterGoalMl: 3000
};

export function isPersistenceAvailable() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    return false;
  }

  return !databaseUrl.includes("your-project") && !databaseUrl.includes("neon_user") && !databaseUrl.includes("<");
}

function getStartOfToday() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

export async function requireCurrentUser() {
  if (!isPersistenceAvailable()) {
    return null;
  }

  const sessionUser = await getCurrentUser();

  if (!sessionUser) {
    return null;
  }

  return ensureUserRecord(sessionUser);
}

async function ensureUserRecord(sessionUser: SessionUser) {
  return prisma.user.upsert({
    where: { email: sessionUser.email },
    update: {
      role: sessionUser.role
    },
    create: {
      id: sessionUser.id,
      email: sessionUser.email,
      role: sessionUser.role,
      name: sessionUser.email.split("@")[0]
    }
  });
}

async function ensureProfile(userId: string) {
  const existingProfile = await prisma.userProfile.findUnique({
    where: { userId }
  });

  if (existingProfile) {
    return existingProfile;
  }

  return prisma.userProfile.create({
    data: {
      userId,
      age: 30,
      gender: "other",
      heightCm: 170,
      currentWeightKg: 75,
      targetWeightKg: 70,
      activityLevel: "moderate",
      goalType: "weight_loss",
      dietPreference: "custom",
      allergies: [],
      workoutFrequency: "3x weekly"
    }
  });
}

export async function ensureTodayGoal(userId: string) {
  const date = getStartOfToday();
  const existingGoal = await prisma.dailyGoal.findUnique({
    where: {
      userId_date: {
        userId,
        date
      }
    }
  });

  if (existingGoal) {
    return existingGoal;
  }

  return prisma.dailyGoal.create({
    data: {
      userId,
      date,
      ...DEFAULT_GOALS
    }
  });
}

export async function applyCalculatorTarget(userId: string, calculatorSlug: string, result: CalculatorResult) {
  const profile = await ensureProfile(userId);
  const todayGoal = await ensureTodayGoal(userId);

  if (calculatorSlug === "daily-calorie-calculator") {
    return prisma.dailyGoal.update({
      where: { id: todayGoal.id },
      data: {
        calorieGoal: Number(result.targetCalories ?? todayGoal.calorieGoal)
      }
    });
  }

  if (calculatorSlug === "macro-calculator") {
    return prisma.dailyGoal.update({
      where: { id: todayGoal.id },
      data: {
        proteinGoalG: Number(result.proteinGrams ?? todayGoal.proteinGoalG),
        carbsGoalG: Number(result.carbsGrams ?? todayGoal.carbsGoalG),
        fatGoalG: Number(result.fatGrams ?? todayGoal.fatGoalG)
      }
    });
  }

  if (calculatorSlug === "protein-calculator") {
    return prisma.dailyGoal.update({
      where: { id: todayGoal.id },
      data: {
        proteinGoalG: Number(result.dailyProtein ?? todayGoal.proteinGoalG)
      }
    });
  }

  if (calculatorSlug === "water-intake-calculator") {
    return prisma.dailyGoal.update({
      where: { id: todayGoal.id },
      data: {
        waterGoalMl: Number(result.waterMl ?? todayGoal.waterGoalMl)
      }
    });
  }

  if (calculatorSlug === "weight-loss-goal-calculator") {
    const currentWeight = Number(profile.currentWeightKg);
    const targetWeight = result.weightToLose ? currentWeight - Number(result.weightToLose) : Number(profile.targetWeightKg);

    return prisma.userProfile.update({
      where: { id: profile.id },
      data: {
        targetWeightKg: targetWeight
      }
    });
  }

  throw new Error("This calculator cannot be applied to the user profile.");
}
