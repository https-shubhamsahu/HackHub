import { collection, query, where, orderBy, limit, getDocs } from "firebase/firestore";
import { db } from "./firebase";

// Optimized query for active TSEC posts
export const getActiveTsecPosts = async (limitCount = 10) => {
  const q = query(
    collection(db, "tsecPosts"),
    where("status", "==", "active"),
    orderBy("createdAt", "desc"),
    limit(limitCount)
  );
  return await getDocs(q);
};

// Optimized query for pending competitions
export const getPendingCompetitions = async (limitCount = 20) => {
  const q = query(
    collection(db, "scrapedCompetitions"),
    where("approvalStatus", "==", "pending"),
    orderBy("scrapedAt", "desc"),
    limit(limitCount)
  );
  return await getDocs(q);
};

// Get featured competitions
export const getFeaturedCompetitions = async (limitCount = 6) => {
  const q = query(
    collection(db, "competitions"),
    where("isFeatured", "==", true),
    orderBy("startDate", "desc"),
    limit(limitCount)
  );
  return await getDocs(q);
};
