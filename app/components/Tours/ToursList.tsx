'use client';

import { useMemo, useState } from 'react';
import {
  ActionIcon,
  Badge,
  Box,
  Card,
  Group,
  Image,
  Pagination,
  Select,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import {
  IconCalendar,
  IconChevronLeft,
  IconChevronRight,
  IconHeart,
  IconHeartFilled,
  IconMapPin,
  IconPlaneDeparture,
  IconStarFilled,
} from '@tabler/icons-react';

export interface TourItem {
  id: string;
  title: string;
  location: string;
  originTag?: string;
  badge?: 'hot-deal' | 'best-seller' | null;
  durationLabel: string;
  rating: number;
  reviews: number;
  imageUrl: string;
  originalPrice?: number;
  price: number;
  currency: string;
  country: 'vietnam' | 'china';
  city: string;
  durationDays: number;
}

export type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'duration-asc';

export interface ToursListProps {
  tours: TourItem[];
  pageSize?: number;
}

export function ToursList({ tours, pageSize = 6 }: ToursListProps) {
  const [sort, setSort] = useState<SortOption>('recommended');
  const [page, setPage] = useState(1);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const sortedTours = useMemo(() => {
    const list = [...tours];
    switch (sort) {
      case 'price-asc':
        return list.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return list.sort((a, b) => b.price - a.price);
      case 'duration-asc':
        return list.sort((a, b) => a.durationDays - b.durationDays);
      case 'recommended':
      default:
        return list;
    }
  }, [tours, sort]);

  const totalPages = Math.max(1, Math.ceil(sortedTours.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const visibleTours = sortedTours.slice(startIndex, startIndex + pageSize);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleChangePage = (nextPage: number) => {
    setPage(nextPage);
  };

  const formatCurrency = (value: number) =>
    value.toLocaleString('vi-VN', { maximumFractionDigits: 0 });

  return (
    <Box component="main" className="flex-1">
      {/* Header */}
      <Group justify="space-between" align="flex-start" mb="md" gap="md" wrap="wrap">
        <Stack gap={4} style={{ flex: 1, minWidth: 0 }}>
          <Title order={2} c="#0d171b" fw={700} fz="xl">
            Danh sách Tour
          </Title>
          <Text fz="sm" c="dimmed">
            Tìm thấy{' '}
            <Text component="span" fw={700} c="blue" inherit>
              {sortedTours.length.toLocaleString('vi-VN')}
            </Text>{' '}
            kết quả phù hợp
          </Text>
        </Stack>

        <Group gap="xs" align="center">
          <Text fz="sm" c="dimmed" visibleFrom="sm">
            Sắp xếp theo:
          </Text>
          <Select
            value={sort}
            onChange={(value) => {
              setSort((value as SortOption) ?? 'recommended');
              setPage(1);
            }}
            data={[
              { value: 'recommended', label: 'Đề xuất' },
              { value: 'price-asc', label: 'Giá: Thấp đến Cao' },
              { value: 'price-desc', label: 'Giá: Cao đến Thấp' },
              { value: 'duration-asc', label: 'Thời lượng: Ngắn nhất' },
            ]}
            size="sm"
            radius="md"
            styles={{
              input: {
                minWidth: 170,
                backgroundColor: 'white',
                color: '#0f172a',
                fontWeight: 500,
              },
              dropdown: {
                color: '#0f172a',
              },
              option: {
                color: '#0f172a',
              },
            }}
          />
        </Group>
      </Group>

      {/* Cards grid */}
      <Box
        component="section"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {visibleTours.map((tour) => {
          const isFavorite = favorites.has(tour.id);
          return (
            <Card
              key={tour.id}
              radius="lg"
              padding="sm"
              withBorder
              shadow="sm"
              className="hover:-translate-y-1 transition-all duration-300 hover:shadow-xl"
              style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}
            >
              <Box pos="relative" h={190} mb="sm" style={{ overflow: 'hidden' }}>
                <Image
                  src={tour.imageUrl}
                  alt={tour.title}
                  w="100%"
                  h="100%"
                  fit="cover"
                  style={{ transition: 'transform 500ms ease', transformOrigin: 'center' }}
                />

                {/* Origin tag / badges */}
                {tour.originTag && !tour.badge && (
                  <Badge
                    leftSection={<IconPlaneDeparture size={14} />}
                    variant="filled"
                    radius="sm"
                    size="xs"
                    color="white"
                    style={{
                      position: 'absolute',
                      top: 12,
                      left: 12,
                      color: '#0f172a',
                      boxShadow: '0 4px 10px rgba(15,23,42,0.25)',
                    }}
                  >
                    {tour.originTag}
                  </Badge>
                )}
                {tour.badge === 'best-seller' && (
                  <Badge
                    color="red"
                    radius="sm"
                    size="xs"
                    style={{ position: 'absolute', top: 12, left: 12 }}
                  >
                    Best Seller
                  </Badge>
                )}
                {tour.badge === 'hot-deal' && (
                  <Badge
                    color="red"
                    radius="sm"
                    size="xs"
                    style={{ position: 'absolute', top: 12, left: 12 }}
                  >
                    HOT DEAL
                  </Badge>
                )}

                {/* Favorite */}
                <ActionIcon
                  variant="filled"
                  radius="xl"
                  size="lg"
                  aria-label={isFavorite ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}
                  onClick={() => toggleFavorite(tour.id)}
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    backgroundColor: 'rgba(15,23,42,0.2)',
                    backdropFilter: 'blur(6px)',
                  }}
                  color={isFavorite ? 'red' : 'gray'}
                >
                  {isFavorite ? <IconHeartFilled size={18} /> : <IconHeart size={18} />}
                </ActionIcon>
              </Box>

              <Stack
                gap={6}
                style={{ flex: 1, paddingLeft: 16, paddingRight: 16, paddingBottom: 16 }}
              >
                <Group gap="xs" justify="space-between">
                  <Group gap={8} c="dimmed" fz={11}>
                    <Group gap={4} px={8} py={3} bg="gray.1" c="dimmed" style={{ borderRadius: 6 }}>
                      <IconCalendar size={14} />
                      <Text fz={11} fw={500}>
                        {tour.durationLabel}
                      </Text>
                    </Group>
                    <Group gap={4}>
                      <IconStarFilled size={14} color="#fbbf24" />
                      <Text fz={11} fw={500} c="dimmed">
                        {tour.rating.toFixed(1)} ({tour.reviews})
                      </Text>
                    </Group>
                  </Group>
                </Group>

                <Text
                  fw={700}
                  fz="sm"
                  c="#0d171b"
                  className="line-clamp-2"
                  style={{ lineHeight: 1.4 }}
                >
                  {tour.title}
                </Text>

                <Group gap={4} mt={2} c="dimmed" fz={11}>
                  <IconMapPin size={14} />
                  <Text className="line-clamp-1">{tour.location}</Text>
                </Group>

                <Group
                  justify="space-between"
                  align="flex-end"
                  mt="auto"
                  pt="sm"
                  style={{ borderTop: '1px dashed rgba(148,163,184,0.6)' }}
                >
                  <Stack gap={2}>
                    {tour.originalPrice && (
                      <Text fz={10} c="dimmed" style={{ textDecoration: 'line-through' }}>
                        {formatCurrency(tour.originalPrice)}
                        {tour.currency}
                      </Text>
                    )}
                    <Group gap={4} align="baseline">
                      <Text fz="lg" fw={700} c="#2badee">
                        {formatCurrency(tour.price)}
                        {tour.currency}
                      </Text>
                      <Text fz={10} c="dimmed">
                        /khách
                      </Text>
                    </Group>
                  </Stack>

                  <Box
                    component="button"
                    type="button"
                    style={{
                      paddingInline: 16,
                      paddingBlock: 8,
                      borderRadius: 10,
                      backgroundColor: '#2badee',
                      color: 'white',
                      fontSize: 13,
                      fontWeight: 700,
                      border: 'none',
                      boxShadow: '0 6px 16px rgba(43,173,238,0.35)',
                      cursor: 'pointer',
                    }}
                  >
                    Đặt ngay
                  </Box>
                </Group>
              </Stack>
            </Card>
          );
        })}
      </Box>

      {/* Pagination */}
      {totalPages > 1 && (
        <Group justify="center" mt="xl">
          <Pagination
            total={totalPages}
            value={currentPage}
            onChange={handleChangePage}
            radius="lg"
            size="sm"
            withEdges
            nextIcon={IconChevronRight}
            previousIcon={IconChevronLeft}
          />
        </Group>
      )}
    </Box>
  );
}
