
import React, { useState, useEffect, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { Photographer, Review } from '../types';

// Redesigned Icons
const MenuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>;
const LoginIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>;
const NotificationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" /></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" /></svg>;
const StarIcon = ({ filled, className = 'w-4 h-4' }: { filled: boolean, className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`${className} ${filled ? 'text-yellow-400' : 'text-gray-600'}`}>
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292z" />
    </svg>
  );

// Category Icons - Updated based on user request
const ProfileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>;
const BodyProfileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h12A2.25 2.25 0 0 0 20.25 14.25V3M3.75 14.25v3.75A2.25 2.25 0 0 0 6 20.25h12a2.25 2.25 0 0 0 2.25-2.25v-3.75M3.75 6.75h16.5" /></svg>;
const ConceptIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.002 9.002 0 0 0 9-9c0-4.968-4.032-9-9-9s-9 4.032-9 9a9.002 9.002 0 0 0 9 9Z" /></svg>;
const HanbokIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" /></svg>;
const WeddingIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H4.5a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875c.398 0 .788.046 1.17.135m-2.34 0a6.375 6.375 0 0 0-1.17-.135m2.34 0V3m2.34 1.875a6.375 6.375 0 0 1 1.17.135M12 3v1.875m-2.34 0a6.375 6.375 0 0 0-1.17.135m5.25 0c-.398 0-.788.046-1.17.135m2.34 0V3m-2.34 1.875a6.375 6.375 0 0 1-1.17.135" /></svg>;
const FamilyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m-7.5-2.966c.59-1.262 1.427-2.317 2.416-3.126m-8.08 9.06a9 9 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-4.28 6.38a9 9 0 0 0 8.56 0" /></svg>;
const CoupleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m-7.5-2.966c.59-1.262 1.427-2.317 2.416-3.126m-3.58 5.076a9.094 9.094 0 0 1-3.741-.479 3 3 0 0 1 4.682-2.72M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4Z" /></svg>;
const CreatorIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z" /></svg>;
const StudioIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5" /></svg>;
const SnapshotIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.776 48.776 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 15a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z" /></svg>;

const categories = [
  { name: '기본프로필', icon: <ProfileIcon />, key: 'profile' },
  { name: '바디프로필', icon: <BodyProfileIcon />, key: 'body-profile' },
  { name: '컨셉촬영', icon: <ConceptIcon />, key: 'concept' },
  { name: '한복촬영', icon: <HanbokIcon />, key: 'hanbok' },
  { name: '웨딩촬영', icon: <WeddingIcon />, key: 'wedding' },
  { name: '가족/돌잔치', icon: <FamilyIcon />, key: 'family' },
  { name: '커플 촬영', icon: <CoupleIcon />, key: 'couple' },
  { name: '크리에이터', icon: <CreatorIcon />, key: 'creator' },
  { name: '스튜디오 대여', icon: <StudioIcon />, key: 'studio' },
  { name: '스냅촬영', icon: <SnapshotIcon />, key: 'snapshot' },
];

const bannerContent = [
    {
        src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3",
        title: "가장 빛나는 순간의 기록",
        subtitle: "플래시의 웨딩 전문 작가와 함께 평생 간직할 추억을 만드세요.",
    },
    {
        src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3",
        title: "나를 가장 나답게,",
        subtitle: "당신의 숨겨진 매력을 담아내는 프로필 사진을 경험하세요.",
    },
    {
        src: "https://images.unsplash.com/photo-1500964757637-c85e8a162699?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3",
        title: "일상 속 특별한 순간들",
        subtitle: "사랑하는 사람과의 모든 순간이 작품이 됩니다.",
    },
];

const PhotographerSliderCard = ({ photographer }: { photographer: Photographer }) => {
  const { setView, setSelectedPhotographerId } = useAppContext();

  const handleClick = () => {
    setSelectedPhotographerId(photographer.id);
    setView('photographer-detail');
  };

  return (
    <button onClick={handleClick} className="flex-shrink-0 w-28 text-center group">
        <img src={photographer.profileImage} alt={photographer.name} className="w-24 h-24 rounded-full object-cover mx-auto border-2 border-gray-700 group-hover:border-fuchsia-500 transition-colors" />
        <h3 className="mt-2 text-sm font-bold text-gray-200 truncate">{photographer.name}</h3>
        <p className="text-xs text-gray-400">{photographer.category}</p>
    </button>
  );
};

interface EnhancedReview extends Review {
    photographerName: string;
    photographerProfileImage: string;
}

const ReviewCard = ({ review }: { review: EnhancedReview }) => {
    return (
        <div className="flex-shrink-0 w-72 bg-gray-800 rounded-xl p-4 space-y-3 border border-gray-700/50 flex flex-col justify-between">
            <div>
                <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} filled={i < review.rating} />)}
                </div>
                <p className="text-gray-200 text-sm h-12 overflow-hidden text-ellipsis">"{review.comment}"</p>
            </div>
            <div className="flex items-center pt-3 border-t border-gray-700">
                <img src={review.photographerProfileImage} alt={review.photographerName} className="w-8 h-8 rounded-full object-cover mr-3" />
                <div>
                    <p className="text-xs text-gray-400">
                        <span className="font-semibold text-gray-200">{review.author}</span>님이 남긴 후기
                    </p>
                    <p className="text-xs text-gray-500">{review.photographerName} 작가</p>
                </div>
            </div>
        </div>
    );
}


export const HomeScreen = () => {
  const { setView, setSelectedCategory, photographers } = useAppContext();
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setView('photographers');
  };

  const allReviews = useMemo(() => {
    const reviewsWithPhotographer = photographers.flatMap(photographer =>
        photographer.reviews.map(review => ({
            ...review,
            photographerName: photographer.name,
            photographerProfileImage: photographer.profileImage
        }))
    );
    return reviewsWithPhotographer.sort(() => 0.5 - Math.random());
  }, [photographers]);

  useEffect(() => {
    const timer = setTimeout(() => {
        setCurrentSlide((prevSlide) => (prevSlide + 1) % bannerContent.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearTimeout(timer);
  }, [currentSlide]);

  return (
    <div className="bg-gray-900 text-white min-h-full">
      <header className="flex items-center justify-between px-4 pt-0">
        <img src="data:image/svg+xml,%3Csvg%20viewBox%3D'0%200%20100%20100'%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%3E%3Crect%20width%3D'100'%20height%3D'100'%20rx%3D'20'%20fill%3D'%238B5CF6'%2F%3E%3Ctext%20x%3D'22'%20y%3D'78'%20font-family%3D'sans-serif'%20font-size%3D'60'%20font-weight%3D'bold'%20fill%3D'white'%3EF%3C%2Ftext%3E%3Cpolygon%20points%3D'72%2C59%2076%2C66%2072%2C73%2068%2C66'%20fill%3D'white'%20%2F%3E%3C%2Fsvg%3E" alt="Flashy Logo" className="h-8" />
        <div className="flex items-center space-x-1">
            <button className="p-2 hover:text-fuchsia-400" aria-label="메뉴"><MenuIcon /></button>
            <button className="p-2 hover:text-fuchsia-400" aria-label="알림"><NotificationIcon /></button>
            <button className="p-2 hover:text-fuchsia-400" aria-label="마이페이지"><LoginIcon /></button>
        </div>
      </header>
      
      <main className="p-4 space-y-8">
        {/* Search Bar */}
        <div className="relative">
            <input type="text" placeholder="어떤 작가를 찾으시나요?" className="w-full bg-gray-800 border border-gray-700 rounded-full py-3 pl-12 pr-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500" />
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none"><SearchIcon /></div>
        </div>

        {/* Hero Banner Slider */}
        <div className="relative h-48 w-full overflow-hidden rounded-2xl group">
             {bannerContent.map((item, index) => (
                <img key={item.src} src={item.src} alt={`Banner ${index + 1}`} className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000" style={{ opacity: index === currentSlide ? 1 : 0 }} />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-4 text-white">
                <h2 className="text-xl font-bold drop-shadow-lg transition-all duration-500" key={`title-${currentSlide}`}>
                    {bannerContent[currentSlide].title}
                </h2>
                <p className="text-sm drop-shadow-lg transition-all duration-500" key={`subtitle-${currentSlide}`}>
                    {bannerContent[currentSlide].subtitle}
                </p>
            </div>
            <div className="absolute bottom-4 right-4 flex space-x-2">
                {bannerContent.map((_, index) => (
                    <button key={index} onClick={() => setCurrentSlide(index)} className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-fuchsia-400 w-4' : 'bg-white/50 w-2'}`} aria-label={`Go to slide ${index + 1}`}></button>
                ))}
            </div>
        </div>

        {/* Category Menu Grid */}
        <div>
            <div className="flex justify-between items-center mb-4">
                 <h2 className="text-xl font-bold">카테고리</h2>
                 <button onClick={() => {}} className="text-sm text-fuchsia-400 font-semibold">전체보기</button>
            </div>
            <div className="grid grid-cols-4 gap-y-4 gap-x-2">
                {categories.slice(0, 8).map((category) => (
                    <button
                        key={category.key}
                        onClick={() => handleCategoryClick(category.name)}
                        className="flex flex-col items-center justify-center space-y-2 text-center group"
                        aria-label={`Select ${category.name} category`}
                    >
                        <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center text-gray-300 group-hover:bg-fuchsia-500/20 group-hover:text-fuchsia-400 transition-all duration-200">
                            <div className="w-8 h-8">{category.icon}</div>
                        </div>
                        <span className="font-medium text-xs text-gray-300 group-hover:text-fuchsia-400 transition-colors">{category.name}</span>
                    </button>
                ))}
            </div>
        </div>

        {/* Famous Photographers Slider */}
        <div>
            <div className="flex justify-between items-center mb-4">
                 <h2 className="text-xl font-bold">주목받는 작가</h2>
                 <button onClick={() => {}} className="text-sm text-fuchsia-400 font-semibold">전체보기</button>
            </div>
            <div className="flex overflow-x-auto space-x-2 -mx-4 px-4 pb-2 scrollbar-hide">
                {photographers.map(p => <PhotographerSliderCard key={p.id} photographer={p} />)}
            </div>
        </div>

         {/* Latest Reviews Slider */}
        <div>
            <div className="flex justify-between items-center mb-4">
                 <h2 className="text-xl font-bold">최신 후기</h2>
            </div>
             <div className="flex overflow-x-auto space-x-4 -mx-4 px-4 pb-2 scrollbar-hide">
                {allReviews.map((r) => <ReviewCard key={r.id} review={r} />)}
            </div>
        </div>

      </main>
    </div>
  );
};
