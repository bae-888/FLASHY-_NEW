import React from 'react';

// Icons for the community screen
const WriteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
    </svg>
);

const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" /></svg>;

const HeartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>;
const CommentIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.068.158 2.148.279 3.238.364.466.037.893.281 1.153.671L12 21l3.652-3.978A1.875 1.875 0 0 1 16.81 16.35c1.09-.085 2.17-.206 3.238-.364 1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.344 48.344 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" /></svg>;

// Mock Community Post Data with corrected image URLs
const communityPosts = [
    {
        id: 1,
        author: '포토홀릭',
        profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop',
        time: '5분 전',
        title: '성수동에서 찍은 스냅사진 공유해요!',
        content: '어제 친구랑 성수동 카페거리에서 스냅사진 찍고 왔어요. 자연광이 너무 예쁘게 들어와서 인생샷 많이 건졌네요! 작가님도 너무 친절하셨어요.',
        image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop',
        likes: 12,
        comments: 3,
        category: '자유게시판'
    },
    {
        id: 2,
        author: '제주앓이',
        profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
        time: '1시간 전',
        title: '제주도 웨딩스냅 작가님 추천받아요!',
        content: '내년 봄에 제주도에서 웨딩스냅 찍으려고 하는데, 감성적인 느낌으로 잘 찍어주시는 작가님 있으면 추천 부탁드려요! 예산은 100만원 전후로 생각하고 있습니다.',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop',
        likes: 5,
        comments: 8,
        category: '작가추천'
    },
    {
        id: 3,
        author: '바프도전',
        profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
        time: '3시간 전',
        title: '바디프로필 D-30 후기',
        content: '드디어 바디프로필 예약하고 왔습니다! 남은 한 달, 식단이랑 운동 더 열심히 해서 멋진 결과물 만들고 싶네요. 다들 응원해주세요!',
        image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop',
        likes: 28,
        comments: 15,
        category: '촬영후기'
    }
];

export const CommunityScreen = () => {
    return (
        <div className="h-full bg-gray-900 flex flex-col">
            <header className="flex-shrink-0 sticky top-0 z-10 bg-gray-900/80 backdrop-blur-sm p-4 border-b border-gray-700 flex items-center justify-between">
                <h1 className="text-xl font-bold text-white">커뮤니티</h1>
                <button className="p-2 hover:text-fuchsia-400" aria-label="Search posts">
                    <SearchIcon />
                </button>
            </header>

            <main className="flex-grow overflow-y-auto p-4 space-y-4 pb-24">
                {communityPosts.map(post => (
                    <div key={post.id} className="bg-gray-800 rounded-lg p-4 border border-gray-700/50 cursor-pointer hover:border-fuchsia-500/50 transition-colors">
                        <div className="flex items-center mb-3">
                            <img src={post.profileImage} alt={post.author} className="w-10 h-10 rounded-full object-cover" />
                            <div className="ml-3">
                                <p className="font-bold text-white">{post.author}</p>
                                <p className="text-xs text-gray-400">{post.time} · <span className="text-fuchsia-400 font-semibold">{post.category}</span></p>
                            </div>
                        </div>
                        <h2 className="font-semibold text-lg text-gray-100 mb-2">{post.title}</h2>
                        <p className="text-sm text-gray-300 mb-3 line-clamp-2">{post.content}</p>
                        {post.image && <img src={post.image} alt="Post content" className="w-full h-40 rounded-md object-cover mb-3" />}
                        <div className="flex items-center text-sm text-gray-400 border-t border-gray-700 pt-2">
                            <div className="flex items-center mr-4 hover:text-red-400 transition-colors">
                               <HeartIcon /> {post.likes}
                            </div>
                            <div className="flex items-center hover:text-blue-400 transition-colors">
                                <CommentIcon /> {post.comments}
                            </div>
                        </div>
                    </div>
                ))}
            </main>

            <div className="absolute bottom-20 right-4 z-20">
                 <button className="bg-fuchsia-600 text-white font-bold py-3 px-5 rounded-full shadow-lg hover:bg-fuchsia-500 transition-transform transform hover:scale-105 flex items-center" aria-label="Write a new post">
                    <WriteIcon />
                    글쓰기
                </button>
            </div>
        </div>
    );
};