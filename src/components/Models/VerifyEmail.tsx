import React, { useState } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/firebase/firebase';
import { sendEmailVerification, signOut } from 'firebase/auth';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';
import { FiRefreshCw, FiLogOut } from 'react-icons/fi';

const VerifyEmail: React.FC = () => {
	const [user] = useAuthState(auth);
	const router = useRouter();
	const [resending, setResending] = useState(false);
	const [checking, setChecking] = useState(false);

	const handleResend = async () => {
		if (!user) return;
		setResending(true);
		const toastId = toast.loading("Sending verification email...", { position: "top-center" });
		try {
			await sendEmailVerification(user);
			toast.update(toastId, {
				render: "Verification email resent! Please check your inbox.",
				type: "success",
				isLoading: false,
				autoClose: 5000,
			});
		} catch (error: any) {
			toast.update(toastId, {
				render: error.message || "Failed to send verification email.",
				type: "error",
				isLoading: false,
				autoClose: 5000,
			});
		} finally {
			setResending(false);
		}
	};

	const handleCheckStatus = async () => {
		if (!user) return;
		setChecking(true);
		try {
			await user.reload();
			const currentUser = auth.currentUser;
			if (currentUser?.emailVerified) {
				toast.success("Email verified successfully! Welcome to NHSCC:OJ.", { position: "top-center" });
				router.push('/');
			} else {
				toast.info("Email not verified yet. Please check your inbox and click the link.", {
					position: "top-center",
					autoClose: 4000,
				});
			}
		} catch (error: any) {
			toast.error(error.message || "An error occurred while checking status.", { position: "top-center" });
		} finally {
			setChecking(false);
		}
	};

	const handleLogout = async () => {
		try {
			await signOut(auth);
			toast.success("Signed out successfully", { position: "top-center", autoClose: 2000 });
		} catch (error: any) {
			toast.error("Failed to sign out");
		}
	};

	return (
		<div className="space-y-6 px-6 pb-6 pt-4 text-center">
			<h3 className="text-xl font-medium text-white">Verify Your Email</h3>
			<p className="text-sm text-gray-300 leading-relaxed">
				We sent a verification link to <span className="text-white font-semibold block mt-1">{user?.email}</span>. Please verify your account to continue.
			</p>

			<div className="space-y-4">
				<button
					type="button"
					onClick={handleCheckStatus}
					disabled={checking}
					className="w-full flex items-center justify-center gap-2 text-white font-medium rounded-lg text-sm px-5 py-2.5 bg-blue-800 hover:bg-blue-900 disabled:opacity-50 transition duration-200"
				>
					{checking ? (
						<>
							<FiRefreshCw className="animate-spin text-base" />
							Checking Status...
						</>
					) : (
						<>
							<FiRefreshCw className="text-base" />
							I Have Verified My Email
						</>
					)}
				</button>

				<button
					type="button"
					onClick={handleResend}
					disabled={resending}
					className="w-full text-white font-medium rounded-lg text-sm px-5 py-2.5 bg-gray-600 hover:bg-gray-700 disabled:opacity-50 transition duration-200"
				>
					{resending ? "Sending..." : "Resend Verification Link"}
				</button>

				<button
					type="button"
					onClick={handleLogout}
					className="w-full flex items-center justify-center gap-2 text-red-500 hover:text-red-400 font-medium rounded-lg text-sm px-5 py-2 transition duration-200"
				>
					<FiLogOut className="text-base" />
					Sign Out
				</button>
			</div>
		</div>
	);
};

export default VerifyEmail;
