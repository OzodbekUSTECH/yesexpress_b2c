'use client';

import React, { useState } from 'react';
import { useLocale } from 'next-intl';

import { story } from '@/src/types';
import Stories from 'stories-react';
import 'stories-react/dist/index.css';
import {IconButton} from "@mui/material";
import { MdClose } from "react-icons/md";
import Image from 'next/image'

interface StoriesBarProps {
	stories: story[];
}

const StoriesBar = ({ stories }: StoriesBarProps) => {
	const locale = useLocale();
	const [open, setOpen] = useState(false);
	const [currentIndex, setCurrentIndex] = useState(0);

	const getImageByLocale = (story: story) => {
		if (locale === 'ru') return story.image_stories_ru;
		if (locale === 'uz') return story.image_stories_uz;
		return story.image_stories_en;
	};
	const getLogoByLocale = (story: story) => {
		if (locale === 'ru') return story.logo_stories_ru;
		if (locale === 'uz') return story.logo_stories_uz;
		return story.logo_stories_en;
	};

	const mappedStories = stories.map((story) => ({
		type: story.file_type === 'image' ? 'image' : 'video',
		url: getImageByLocale(story),
		duration: 5000,
	}));


	return (
		<>
			<div className="flex gap-4 overflow-x-auto ">
				{stories.map((story, index) => (
					<div
						key={story.id}
						className="flex flex-col items-center cursor-pointer"
						onClick={() => {
							setCurrentIndex(index);
							setOpen(true);
						}}
					>
						<div
							className="relative w-16 h-16 rounded-full border-3"
							style={{ borderColor: '#53B14D' }}
						>
							<Image
								src={getLogoByLocale(story)}
								alt={story.title}
								fill
								style={{borderRadius:"100%", objectFit:'cover', width:'100%', height:'100%'}}
								sizes="64px"
							/>
						</div>
					</div>
				))}
			</div>

			{open && (
				<div className="fixed inset-0 z-50 bg-[#00000099] flex items-center justify-center m-0">
					<div className="w-full max-w-md h-screen relative">
					<IconButton
						sx={{
							position: 'absolute',
							right: 0,
							top: 0,
							zIndex: 60,
						}}
						onClick={() => setOpen(false)}
					>
						<MdClose color={'white'} />
					</IconButton>
						<Stories
							stories={mappedStories}
							startIndex={currentIndex}
							width="100%"
							height="100vh"
							onAllStoriesEnd={() => setOpen(false)}
						/>
					</div>
				</div>
			)}
		</>
	);
};

export default StoriesBar;
