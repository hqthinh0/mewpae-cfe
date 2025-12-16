import { getTranslations } from 'next-intl/server';
import {
  Container,
  Title,
  Text,
  Stack,
  Box,
  Grid,
  GridCol,
  Paper,
  Group,
  Badge,
  Button,
  Divider,
  List,
  ListItem,
  ThemeIcon,
} from '@mantine/core';
import { setRequestLocale } from 'next-intl/server';
import { type Locale } from '@/i18n';
import {
  IconCalendar,
  IconMapPin,
  IconUsers,
  IconCurrencyDollar,
  IconCheck,
  IconX,
} from '@tabler/icons-react';
import { SectionTourCardRow } from '@/app/components/SectionTourCardRow/SectionTourCardRow';
import Link from 'next/link';
import GalleryGrid from '@/app/components/Gallery/GalleryGrid/GalleryGrid';

interface TourDetail {
  id: number;
  title: string;
  subtitle: string;
  price: string;
  image: string;
  badgeColor: string;
  destinations: string[];
  duration: string;
  groupSize: string;
  description: string;
  highlights: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
  }[];
  included: string[];
  excluded: string[];
  images: string[];
}

// Mock data - In production, this would come from an API or database
const getTourDetail = (id: string): TourDetail | null => {
  const tours: Record<string, TourDetail> = {
    '1': {
      id: 1,
      title: '南光九州',
      subtitle: '佐賀溫泉、豪斯登堡、雲仙+別府',
      price: '優惠價格',
      image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=1920&h=1080&fit=crop',
      badgeColor: 'green',
      destinations: ['佐賀溫泉', '豪斯登堡', '雲仙', '別府'],
      duration: '5 days / 4 nights',
      groupSize: '2-15 people',
      description:
        "Experience the beauty of Kyushu with visits to Saga Onsen, Huis Ten Bosch, Unzen, and Beppu. This comprehensive tour takes you through some of Japan's most beautiful hot spring destinations and theme parks.",
      highlights: [
        'Visit famous hot spring resorts',
        'Explore Huis Ten Bosch theme park',
        'Enjoy traditional Japanese cuisine',
        'Experience authentic Japanese culture',
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Saga',
          description:
            'Arrive at Saga Airport, transfer to hotel. Visit Saga Onsen in the evening.',
        },
        {
          day: 2,
          title: 'Huis Ten Bosch',
          description:
            'Full day exploration of Huis Ten Bosch theme park, inspired by Dutch architecture.',
        },
        {
          day: 3,
          title: 'Unzen Hot Springs',
          description:
            'Travel to Unzen and enjoy the natural hot springs and beautiful mountain scenery.',
        },
        {
          day: 4,
          title: 'Beppu Hot Springs',
          description:
            "Visit Beppu, one of Japan's most famous hot spring destinations with unique colored hot springs.",
        },
        {
          day: 5,
          title: 'Departure',
          description:
            'Free time for last-minute shopping, then transfer to airport for departure.',
        },
      ],
      included: [
        'Accommodation (4 nights)',
        'All transportation',
        'Entrance fees to attractions',
        'Breakfast daily',
        'Professional tour guide',
        'Travel insurance',
      ],
      excluded: [
        'International flights',
        'Lunch and dinner',
        'Personal expenses',
        'Optional activities',
        'Tips and gratuities',
      ],
      images: [
        'https://images.unsplash.com/photo-1528164344705-47542687000d?w=800',
        'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800',
        'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800',
      ],
    },
    '2': {
      id: 2,
      title: '越南峴港',
      subtitle: '夢幻世界、巴拿山、靈姑三大景點',
      price: '優惠價格',
      image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=1920&h=1080&fit=crop',
      badgeColor: 'blue',
      destinations: ['巴拿山', '靈姑灣', '夢幻世界'],
      duration: '4 days / 3 nights',
      groupSize: '2-20 people',
      description:
        'Discover the beauty of Da Nang with visits to Ba Na Hills, Lang Co Bay, and Fantasy Park. Experience the perfect blend of natural beauty and modern attractions.',
      highlights: [
        'Golden Bridge at Ba Na Hills',
        'Beautiful Lang Co Bay',
        'Fantasy Park entertainment',
        'Delicious Vietnamese cuisine',
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Da Nang',
          description:
            'Arrive at Da Nang Airport, transfer to hotel. Evening free to explore the city.',
        },
        {
          day: 2,
          title: 'Ba Na Hills',
          description:
            'Full day at Ba Na Hills, visit the famous Golden Bridge and enjoy the cable car ride with stunning views.',
        },
        {
          day: 3,
          title: 'Lang Co Bay & Fantasy Park',
          description:
            'Morning visit to beautiful Lang Co Bay, afternoon at Fantasy Park for entertainment and fun.',
        },
        {
          day: 4,
          title: 'Departure',
          description: 'Free time for shopping, then transfer to airport for departure.',
        },
      ],
      included: [
        'Accommodation (3 nights)',
        'All transportation',
        'Entrance fees',
        'Breakfast daily',
        'Professional tour guide',
      ],
      excluded: [
        'International flights',
        'Lunch and dinner',
        'Personal expenses',
        'Optional activities',
      ],
      images: [
        'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800',
        'https://images.unsplash.com/photo-1528164344705-47542687000d?w=800',
        'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800',
      ],
    },
  };

  return tours[id] || null;
};

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('tourDetail');

  const tour = getTourDetail(id);

  if (!tour) {
    return (
      <Box py="xl">
        <Container size="xl">
          <Stack align="center" gap="md">
            <Title order={1}>{t('notFound.title')}</Title>
            <Text c="dimmed">{t('notFound.description')}</Text>
            <Link href={`/${locale}`} passHref legacyBehavior>
              <Button component="a" variant="light">
                {t('notFound.backHome')}
              </Button>
            </Link>
          </Stack>
        </Container>
      </Box>
    );
  }

  const relatedTours = [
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
  ];

  return (
    <Container size="xl">
      {/* Hero Section */}
      <GalleryGrid images={tour.images.concat(tour.image)} h={{ base: 300, xs: 450, md: 650 }} />
      {/* <Box
        style={{
          position: 'relative',
          height: '60vh',
          minHeight: 400,
          backgroundImage: `url(${tour.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Box
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))',
          }}
        />
        <Container size="xl" style={{ position: 'relative', height: '100%' }}>
          <Stack justify="flex-end" style={{ height: '100%', paddingBottom: '3rem' }} gap="md">
            <Badge color={tour.badgeColor} size="lg" variant="light">
              {tour.price}
            </Badge>
            <Title order={1} size="h1" c="white" fw={700}>
              {tour.title}
            </Title>
            <Text size="xl" c="white" fw={500}>
              {tour.subtitle}
            </Text>
            <Group gap="lg" mt="md">
              <Group gap={8}>
                <IconCalendar size={20} color="white" />
                <Text c="white" size="sm">
                  {tour.duration}
                </Text>
              </Group>
              <Group gap={8}>
                <IconUsers size={20} color="white" />
                <Text c="white" size="sm">
                  {tour.groupSize}
                </Text>
              </Group>
              <Group gap={8}>
                <IconMapPin size={20} color="white" />
                <Text c="white" size="sm">
                  {tour.destinations.join(', ')}
                </Text>
              </Group>
            </Group>
          </Stack>
        </Container>
      </Box> */}

      <Container size="xl" py="xl">
        <Grid>
          {/* Main Content */}
          <GridCol span={{ base: 12, md: 8 }}>
            <Stack gap="xl">
              {/* Description */}
              <Paper p="lg" radius="md" withBorder>
                <Stack gap="md">
                  <Title order={2}>{t('sections.description')}</Title>
                  <Text size="md" style={{ lineHeight: 1.8 }}>
                    {tour.description}
                  </Text>
                </Stack>
              </Paper>

              {/* Highlights */}
              <Paper p="lg" radius="md" withBorder>
                <Stack gap="md">
                  <Title order={2}>{t('sections.highlights')}</Title>
                  <List
                    spacing="sm"
                    size="md"
                    icon={
                      <ThemeIcon color="blue" size={24} radius="xl">
                        <IconCheck size={16} />
                      </ThemeIcon>
                    }
                  >
                    {tour.highlights.map((highlight, index) => (
                      <ListItem key={index}>{highlight}</ListItem>
                    ))}
                  </List>
                </Stack>
              </Paper>

              {/* Itinerary */}
              <Paper p="lg" radius="md" withBorder>
                <Stack gap="md">
                  <Title order={2}>{t('sections.itinerary')}</Title>
                  <Stack gap="lg">
                    {tour.itinerary.map((item, index) => (
                      <Box key={index}>
                        <Group gap="md" mb="sm">
                          <Badge size="lg" variant="filled" color="blue">
                            {t('itinerary.day')} {item.day}
                          </Badge>
                          <Title order={4}>{item.title}</Title>
                        </Group>
                        <Text size="sm" c="dimmed" pl={{ base: 0, sm: 60 }}>
                          {item.description}
                        </Text>
                        {index < tour.itinerary.length - 1 && <Divider mt="md" />}
                      </Box>
                    ))}
                  </Stack>
                </Stack>
              </Paper>

              {/* Gallery */}
              {tour.images && tour.images.length > 0 && (
                <Paper p="lg" radius="md" withBorder>
                  <Stack gap="md">
                    <Title order={2}>{t('sections.gallery')}</Title>
                    <Grid>
                      {tour.images.map((img, index) => (
                        <GridCol key={index} span={{ base: 12, sm: 6 }}>
                          <Box
                            style={{
                              height: 200,
                              backgroundImage: `url(${img})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center',
                              borderRadius: 8,
                            }}
                          />
                        </GridCol>
                      ))}
                    </Grid>
                  </Stack>
                </Paper>
              )}
            </Stack>
          </GridCol>

          {/* Sidebar */}
          <GridCol span={{ base: 12, md: 4 }}>
            <Stack gap="md" style={{ position: 'sticky', top: 100 }}>
              {/* Booking Card */}
              <Paper p="lg" radius="md" withBorder shadow="md">
                <Stack gap="lg">
                  <Title order={3}>{t('booking.title')}</Title>

                  <Stack gap="sm">
                    <Group justify="space-between">
                      <Group gap={8}>
                        <IconCurrencyDollar size={20} />
                        <Text fw={500}>{t('booking.price')}</Text>
                      </Group>
                      <Text size="lg" fw={700} c="blue">
                        {tour.price}
                      </Text>
                    </Group>

                    <Divider />

                    <Group justify="space-between">
                      <Group gap={8}>
                        <IconCalendar size={20} />
                        <Text>{t('booking.duration')}</Text>
                      </Group>
                      <Text>{tour.duration}</Text>
                    </Group>

                    <Group justify="space-between">
                      <Group gap={8}>
                        <IconUsers size={20} />
                        <Text>{t('booking.groupSize')}</Text>
                      </Group>
                      <Text>{tour.groupSize}</Text>
                    </Group>
                  </Stack>

                  <Link href={`/${locale}/contact`} passHref>
                    <Button size="lg" fullWidth variant="filled">
                      {t('booking.button')}
                    </Button>
                  </Link>
                </Stack>
              </Paper>

              {/* Included/Excluded */}
              <Paper p="lg" radius="md" withBorder>
                <Stack gap="lg">
                  <Box>
                    <Title order={4} mb="md">
                      {t('sections.included')}
                    </Title>
                    <List
                      spacing="xs"
                      size="sm"
                      icon={
                        <ThemeIcon color="green" size={20} radius="xl">
                          <IconCheck size={12} />
                        </ThemeIcon>
                      }
                    >
                      {tour.included.map((item, index) => (
                        <ListItem key={index}>{item}</ListItem>
                      ))}
                    </List>
                  </Box>

                  <Divider />

                  <Box>
                    <Title order={4} mb="md">
                      {t('sections.excluded')}
                    </Title>
                    <List
                      spacing="xs"
                      size="sm"
                      icon={
                        <ThemeIcon color="red" size={20} radius="xl">
                          <IconX size={12} />
                        </ThemeIcon>
                      }
                    >
                      {tour.excluded.map((item, index) => (
                        <ListItem key={index}>{item}</ListItem>
                      ))}
                    </List>
                  </Box>
                </Stack>
              </Paper>
            </Stack>
          </GridCol>
        </Grid>

        {/* Related Tours */}
        {relatedTours.length > 0 && (
          <Box mt="xl">
            <SectionTourCardRow sectionTitle={t('sections.relatedTours')} tours={relatedTours} />
          </Box>
        )}
      </Container>
    </Container>
  );
}
