import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/firebase/firebase';

export function useRequireEmailVerification() {
	const [user, loading] = useAuthState(auth);
	const router = useRouter();

	useEffect(() => {
		if (loading) return;

		// List of public paths that do not require verification
		const publicPaths = ['/auth'];

		if (user && !user.emailVerified && !publicPaths.includes(router.pathname)) {
			router.push('/auth');
		}
	}, [user, loading, router.pathname, router]);
}
