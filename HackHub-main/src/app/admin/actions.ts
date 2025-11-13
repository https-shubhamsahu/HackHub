'use server';

import { getFirestore, collection, addDoc, updateDoc, deleteDoc, doc, getDocs, serverTimestamp, Timestamp, query, where } from 'firebase/firestore';
import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { firebaseConfig } from '@/firebase/config';
import { TSECPost, ScrapedCompetition } from '@/lib/types';
import { scrapeDevfolioHackathons } from '@/lib/devfolio-scraper';

const getServerApp = (): FirebaseApp => {
	return getApps().length ? getApp() : initializeApp(firebaseConfig);
};

/**
 * Create a new TSEC-specific post (Admin only)
 */
export async function createTSECPost(formData: FormData) {
	try {
		const app = getServerApp();
		const db = getFirestore(app);
		const tsecPostsRef = collection(db, 'tsecPosts');

		const newPost: Omit<TSECPost, 'id'> = {
			title: formData.get('title') as string,
			description: formData.get('description') as string,
			domain: formData.get('domain') as string,
			deadline: Timestamp.fromDate(new Date(formData.get('deadline') as string)),
			registrationLink: formData.get('registrationLink') as string,
			teamSize: formData.get('teamSize') as string,
			organizer: (formData.get('organizer') as string) || 'TSEC',
			location: (formData.get('location') as string) || '',
			isTSECOnly: formData.get('isTSECOnly') === 'true',
			requirements: (formData.get('requirements') as string)?.split(',').map(r => r.trim()) || [],
			prizes: (formData.get('prizes') as string)?.split(',').map(p => p.trim()) || [],
			imageUrl: (formData.get('imageUrl') as string) || '',
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp(),
			authorId: 'server',
			status: 'active',
			interestedUserIds: [],
			upvotes: 0,
			downvotes: 0,
		};

		const docRef = await addDoc(tsecPostsRef, newPost);

		return {
			success: true,
			message: 'TSEC post created successfully',
			postId: docRef.id,
		};
	} catch (error: any) {
		console.error('Error creating TSEC post:', error);
		return { success: false, message: error.message || 'Failed to create TSEC post' };
	}
}

/**
 * Trigger manual scraping of Devfolio
 */
export async function triggerDevfolioScrape() {
	try {
		// Scrape competitions
		const competitions = await scrapeDevfolioHackathons();

		// Save to Firestore
		const app = getServerApp();
		const db = getFirestore(app);
		const scrapedRef = collection(db, 'scrapedCompetitions');

		let savedCount = 0;
		for (const comp of competitions) {
			// Remove undefined fields and coerce deadline if it's a string/date
			const cleaned: any = Object.fromEntries(
				Object.entries(comp).filter(([_, v]) => v !== undefined)
			);
			if (cleaned.deadline) {
				try {
					const d = typeof cleaned.deadline === 'string' ? new Date(cleaned.deadline) : cleaned.deadline;
					if (d instanceof Date && !isNaN(d.getTime())) {
						cleaned.deadline = Timestamp.fromDate(d);
					} else {
						delete cleaned.deadline;
					}
				} catch {
					delete cleaned.deadline;
				}
			}

			await addDoc(scrapedRef, {
				...cleaned,
				scrapedAt: serverTimestamp(),
				approvalStatus: 'pending',
			});
			savedCount++;
		}

		return { success: true, message: `Successfully scraped ${savedCount} competitions`, count: savedCount };
	} catch (error: any) {
		console.error('Error scraping Devfolio:', error);
		return { success: false, message: error.message || 'Scraping failed' };
	}
}

/**
 * Approve a scraped competition (Admin only) — relaxed for local dev
 */
export async function approveScrapedCompetition(competitionId: string, edits?: Partial<ScrapedCompetition>) {
	try {
		const app = getServerApp();
		const db = getFirestore(app);
		const compRef = doc(db, 'scrapedCompetitions', competitionId);

		const updateData: any = {
			approvalStatus: 'approved',
			approvedBy: 'local-admin',
			approvedAt: serverTimestamp(),
			...edits,
		};
		if (edits) updateData.editedFields = Object.keys(edits);

		await updateDoc(compRef, updateData);
		return { success: true, message: 'Competition approved successfully' };
	} catch (error: any) {
		console.error('Error approving competition:', error);
		return { success: false, message: error.message || 'Approval failed' };
	}
}

/**
 * Reject a scraped competition (Admin only) — relaxed for local dev
 */
export async function rejectScrapedCompetition(competitionId: string, reason: string) {
	try {
		const app = getServerApp();
		const db = getFirestore(app);
		const compRef = doc(db, 'scrapedCompetitions', competitionId);

		await updateDoc(compRef, {
			approvalStatus: 'rejected',
			approvedBy: 'local-admin',
			approvedAt: serverTimestamp(),
			rejectionReason: reason,
		});
		return { success: true, message: 'Competition rejected' };
	} catch (error: any) {
		console.error('Error rejecting competition:', error);
		return { success: false, message: error.message || 'Rejection failed' };
	}
}

/**
 * Delete demo data (Admin only) — relaxed for local dev
 */
export async function clearDemoData() {
	try {
		const app = getServerApp();
		const db = getFirestore(app);

		// Clear competitions
		const competitionsRef = collection(db, 'competitions');
		const competitionsSnapshot = await getDocs(competitionsRef);
		let deletedCount = 0;
		for (const docSnap of competitionsSnapshot.docs) {
			await deleteDoc(doc(db, 'competitions', docSnap.id));
			deletedCount++;
		}

		// Clear hackathon posts
		const postsRef = collection(db, 'hackathonPosts');
		const postsSnapshot = await getDocs(postsRef);
		for (const docSnap of postsSnapshot.docs) {
			await deleteDoc(doc(db, 'hackathonPosts', docSnap.id));
			deletedCount++;
		}

		return { success: true, message: `Deleted ${deletedCount} demo items`, count: deletedCount };
	} catch (error: any) {
		console.error('Error clearing demo data:', error);
		return { success: false, message: error.message || 'Failed to clear demo data' };
	}
}
