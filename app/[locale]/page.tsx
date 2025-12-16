import { WhyTravel } from '@/app/components/WhyTravel';
// import { BannerCarousel } from '@/app/components/SectionBanner/SectionBannerCarousel/BannerCarousel';
import { BannerCarouselCustom } from '@/app/components/SectionBanner/SectionBannerCustom/BannerCarouselCustom';
import { AboutUs } from '@/app/components/AboutUs/AboutUs';
import { VisionCommitment } from '@/app/components/VisionCommitment';
import {
  IconLeaf,
  IconFish,
  IconBeach,
  IconToolsKitchen2,
  IconTarget,
  IconCompass,
  IconShieldCheck,
  IconBulb,
  IconHeart,
  IconTrendingUp,
} from '@tabler/icons-react';
import { getTranslations } from 'next-intl/server';
import { type Locale } from '@/i18n';
import { SectionTourCardRow } from '../components/SectionTourCardRow/SectionTourCardRow';
import CustomerReviewCard from '../components/Card/CustomerReviewCard/CustomerReviewCard';
import SectionReview from '../components/SectionReview/SectionReview';
import { Box, Stack } from '@mantine/core';

interface TourCard {
  id: number;
  title: string;
  subtitle: string;
  price?: string;
  image: string;
  badgeColor: string;
  destinations?: string[];
}

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = await getTranslations('home');

  const bannerSlides = [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&h=1080&fit=crop',
      subtitle: t('banner.slide1.subtitle'),
      title: t('banner.slide1.title'),
      description: t('banner.slide1.description'),
      ctaText: t('banner.slide1.cta'),
      ctaLink: `/${locale}/contact`,
      textPosition: 'center' as const,
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&h=1080&fit=crop',
      subtitle: t('banner.slide2.subtitle'),
      title: t('banner.slide2.title'),
      description: t('banner.slide2.description'),
      ctaText: t('banner.slide2.cta'),
      ctaLink: `/${locale}/services`,
      textPosition: 'center' as const,
    },
    {
      id: '3',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&h=1080&fit=crop',
      subtitle: t('banner.slide3.subtitle'),
      title: t('banner.slide3.title'),
      description: t('banner.slide3.description'),
      ctaText: t('banner.slide3.cta'),
      ctaLink: `/${locale}/visa`,
      textPosition: 'center' as const,
    },
  ];

  const tourCardsData: TourCard[] = [
    {
      id: 1,
      title: '南光九州',
      subtitle: '佐賀溫泉、豪斯登堡、雲仙+別府',
      price: '優惠價格',
      image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=800',
      badgeColor: 'green',
      destinations: ['佐賀溫泉', '豪斯登堡'],
    },
    {
      id: 2,
      title: '越南峴港',
      subtitle: '夢幻世界、巴拿山、靈姑三大景點',
      price: '優惠價格',
      image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800',
      badgeColor: 'blue',
      destinations: ['巴拿山', '靈姑灣'],
    },
    {
      id: 3,
      title: '金廈小三通',
      subtitle: '廈門VIP榮譽遊、鼓浪嶼魔術街',
      price: '優惠價格',
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800',

      badgeColor: 'orange',
      destinations: ['廈門', '鼓浪嶼'],
    },
    {
      id: 4,
      title: '越捷航空專區',
      subtitle: '快來，台灣出發越南線特惠線機會不容錯過',
      image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800',
      badgeColor: 'red',
      destinations: ['台灣', '越南'],
    },
    {
      id: 5,
      title: '超划航空專區',
      subtitle: '超划航空推出最新折扣',
      image: 'https://images.unsplash.com/photo-1598944159098-4ef2c4c9dc78?w=800',
      badgeColor: 'cyan',
    },
  ];

  const features = [
    {
      icon: <IconLeaf size={60} />,
      title: t('features.naturalBeauty.title'),
      description: t('features.naturalBeauty.description'),
    },
    {
      icon: <IconFish size={60} />,
      title: t('features.coralReefs.title'),
      description: t('features.coralReefs.description'),
    },
    {
      icon: <IconBeach size={60} />,
      title: t('features.hiddenBeaches.title'),
      description: t('features.hiddenBeaches.description'),
    },
    {
      icon: <IconToolsKitchen2 size={60} />,
      title: t('features.localCuisine.title'),
      description: t('features.localCuisine.description'),
    },
  ];

  const aboutItems = [
    {
      icon: <IconTarget size={26} />,
      title: t('aboutUs.objective.title'),
      description: t('aboutUs.objective.description'),
    },
    {
      icon: <IconCompass size={26} />,
      title: t('aboutUs.orientation.title'),
      description: t('aboutUs.orientation.description'),
    },
  ];

  const commitments = [
    {
      icon: <IconShieldCheck size={40} />,
      title: t('visionCommitment.commitments.safety.title'),
      description: t('visionCommitment.commitments.safety.description'),
    },
    {
      icon: <IconBulb size={40} />,
      title: t('visionCommitment.commitments.creative.title'),
      description: t('visionCommitment.commitments.creative.description'),
    },
    {
      icon: <IconHeart size={40} />,
      title: t('visionCommitment.commitments.transparent.title'),
      description: t('visionCommitment.commitments.transparent.description'),
    },
    {
      icon: <IconTrendingUp size={40} />,
      title: t('visionCommitment.commitments.modern.title'),
      description: t('visionCommitment.commitments.modern.description'),
    },
  ];

  return (
    <main>
      <BannerCarouselCustom
        slides={bannerSlides}
        autoplay={true}
        autoplayInterval={7_000}
        height="calc(100vh - var(--header-height))"
      />

      <Box>
        <SectionTourCardRow sectionTitle={t('tourSections.featuredTours')} tours={tourCardsData} />
        <SectionTourCardRow sectionTitle={t('tourSections.northernTours')} tours={tourCardsData} />
        <SectionTourCardRow sectionTitle={t('tourSections.centralTours')} tours={tourCardsData} />
        <SectionTourCardRow sectionTitle={t('tourSections.southernTours')} tours={tourCardsData} />
      </Box>

      <AboutUs
        sectionTitle={t('aboutUs.sectionTitle')}
        mainHeading={'Mewpae'}
        subHeading={'Kiến tạo hành trình'}
        description={t('aboutUs.description')}
        items={aboutItems}
        imageUrl="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&h=800&fit=crop"
      />

      <VisionCommitment
        sectionTitle={t('visionCommitment.sectionTitle')}
        mainHeading={t('visionCommitment.mainHeading')}
        description={t('visionCommitment.description')}
        commitments={commitments}
      />

      {/* <WhyTravel
        sectionTitle={t('whyTravel.sectionTitle')}
        mainHeading={t('whyTravel.mainHeading')}
        description={[t('whyTravel.description1'), t('whyTravel.description2')]}
        features={features}
      /> */}

      <SectionReview />
    </main>
  );
}
