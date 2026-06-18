import React from 'react';
import Link from 'next/link';
import { User } from '@/utils/types/user';
import { FiUser, FiCalendar, FiAward, FiCheckCircle, FiStar, FiHeart, FiSearch } from 'react-icons/fi';

type ProfileProps = {
	user: User;
};

const Profile: React.FC<ProfileProps> = ({ user }) => {
	const joinDate = user.createdAt
		? new Date(user.createdAt).toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric',
		})
		: 'N/A';

	// Safe lengths
	const solvedCount = user.solvedProblems?.length || 0;
	const starredCount = user.starredProblems?.length || 0;
	const likedCount = user.likedProblems?.length || 0;
	const dislikedCount = user.dislikedProblems?.length || 0;
	const reactionsCount = likedCount + dislikedCount;

	const userInitial = user.displayName ? user.displayName.charAt(0).toUpperCase() : '?';

	return (
		<div className='bg-dark-layer-2 min-h-screen text-white px-6 py-12'>
			<div className='max-w-4xl mx-auto space-y-8 animate-fade-in'>
				{/* Hero Card */}
				<div className='bg-dark-layer-1 border border-dark-divider-border-2 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-nice-pink/30 hover:shadow-nice-pink/5'>
					<div className='absolute -top-10 -right-10 w-40 h-40 bg-nice-pink/5 rounded-full blur-3xl pointer-events-none'></div>
					<div className='absolute -bottom-10 -left-10 w-40 h-40 bg-dark-periwinkle/5 rounded-full blur-3xl pointer-events-none'></div>

					<div className='flex flex-col md:flex-row items-center gap-6 md:gap-8 z-10 relative'>
						{/* User Avatar */}
						<div className='w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-gradient-to-tr from-nice-pink to-dark-periwinkle flex items-center justify-center shadow-lg shadow-nice-pink/20 font-bold text-white text-4xl select-none'>
							{userInitial}
						</div>

						{/* User Info */}
						<div className='flex-1 text-center md:text-left space-y-3'>
							<div className='flex flex-col md:flex-row md:items-center gap-2 md:gap-3 justify-center md:justify-start'>
								<h1 className='text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-nice-pink to-dark-periwinkle'>
									{user.displayName}
								</h1>
								{user.isAdmin && (
									<span className='inline-flex items-center gap-1 self-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20'>
										<FiAward />
										Admin
									</span>
								)}
							</div>
							<div className='flex items-center justify-center md:justify-start gap-2 text-xs text-dark-gray-6'>
								<FiCalendar className='text-sm' />
								<span>Joined on {joinDate}</span>
							</div>
						</div>
					</div>
				</div>

				{/* Stats Row */}
				<div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
					{/* Solved Problems Card */}
					<div className='bg-dark-layer-1 border border-dark-divider-border-2 rounded-xl p-5 flex items-center gap-4 transition-all duration-300 hover:translate-y-[-2px] hover:border-dark-green-s/30'>
						<div className='p-3 bg-dark-green-s/10 rounded-lg text-dark-green-s text-2xl'>
							<FiCheckCircle />
						</div>
						<div>
							<p className='text-dark-gray-6 text-xs font-bold uppercase tracking-wider'>Problems Solved</p>
							<p className='text-2xl font-black mt-0.5'>{solvedCount}</p>
						</div>
					</div>

					{/* Starred Problems Card */}
					<div className='bg-dark-layer-1 border border-dark-divider-border-2 rounded-xl p-5 flex items-center gap-4 transition-all duration-300 hover:translate-y-[-2px] hover:border-dark-yellow/30'>
						<div className='p-3 bg-dark-yellow/10 rounded-lg text-dark-yellow text-2xl'>
							<FiStar />
						</div>
						<div>
							<p className='text-dark-gray-6 text-xs font-bold uppercase tracking-wider'>Starred Problems</p>
							<p className='text-2xl font-black mt-0.5'>{starredCount}</p>
						</div>
					</div>

					{/* Reactions Card */}
					<div className='bg-dark-layer-1 border border-dark-divider-border-2 rounded-xl p-5 flex items-center gap-4 transition-all duration-300 hover:translate-y-[-2px] hover:border-nice-pink/30'>
						<div className='p-3 bg-nice-pink/10 rounded-lg text-nice-pink text-2xl'>
							<FiHeart />
						</div>
						<div>
							<p className='text-dark-gray-6 text-xs font-bold uppercase tracking-wider'>Reactions Given</p>
							<p className='text-2xl font-black mt-0.5'>{reactionsCount}</p>
						</div>
					</div>
				</div>

				{/* Problems Lists */}
				<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
					{/* Solved Problems List */}
					<div className='bg-dark-layer-1 border border-dark-divider-border-2 rounded-2xl p-6 flex flex-col space-y-4'>
						<h2 className='text-lg font-bold flex items-center gap-2 border-b border-dark-divider-border-2 pb-3'>
							<FiCheckCircle className='text-dark-green-s' />
							Solved Problems
						</h2>
						<div className='flex-1 overflow-y-auto max-h-[250px] pr-2'>
							{user.solvedProblems && user.solvedProblems.length > 0 ? (
								<div className='flex flex-wrap gap-2'>
									{user.solvedProblems.map((problemId) => (
										<Link
											key={problemId}
											href={`/problem/${problemId}`}
											className='px-3 py-1.5 bg-dark-fill-2 hover:bg-dark-green-s/20 hover:text-dark-green-s border border-dark-divider-border-2 hover:border-dark-green-s/40 rounded-lg text-sm font-semibold transition duration-200'
										>
											{problemId}
										</Link>
									))}
								</div>
							) : (
								<div className='text-center py-8 text-dark-gray-6 space-y-3'>
									<p className='text-sm italic'>No problems solved yet.</p>
									<Link href='/problems' className='inline-flex items-center gap-1.5 px-4 py-2 bg-dark-fill-2 hover:bg-dark-fill-3 border border-dark-divider-border-2 text-xs font-semibold rounded-lg text-white transition duration-200'>
										<FiSearch /> Browse Problems
									</Link>
								</div>
							)}
						</div>
					</div>

					{/* Starred Problems List */}
					<div className='bg-dark-layer-1 border border-dark-divider-border-2 rounded-2xl p-6 flex flex-col space-y-4'>
						<h2 className='text-lg font-bold flex items-center gap-2 border-b border-dark-divider-border-2 pb-3'>
							<FiStar className='text-dark-yellow' />
							Starred Problems
						</h2>
						<div className='flex-1 overflow-y-auto max-h-[250px] pr-2'>
							{user.starredProblems && user.starredProblems.length > 0 ? (
								<div className='flex flex-wrap gap-2'>
									{user.starredProblems.map((problemId) => (
										<Link
											key={problemId}
											href={`/problem/${problemId}`}
											className='px-3 py-1.5 bg-dark-fill-2 hover:bg-dark-yellow/20 hover:text-dark-yellow border border-dark-divider-border-2 hover:border-dark-yellow/40 rounded-lg text-sm font-semibold transition duration-200'
										>
											{problemId}
										</Link>
									))}
								</div>
							) : (
								<div className='text-center py-8 text-dark-gray-6 space-y-3'>
									<p className='text-sm italic'>No starred problems yet.</p>
									<Link href='/problems' className='inline-flex items-center gap-1.5 px-4 py-2 bg-dark-fill-2 hover:bg-dark-fill-3 border border-dark-divider-border-2 text-xs font-semibold rounded-lg text-white transition duration-200'>
										<FiSearch /> Find Favorites
									</Link>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Profile;