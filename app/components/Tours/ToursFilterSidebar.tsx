'use client';

import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  Checkbox,
  Divider,
  Group,
  RangeSlider,
  Slider,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { IconAdjustmentsHorizontal } from '@tabler/icons-react';

export type DestinationCountry = 'vietnam' | 'china';

export interface ToursFilterValues {
  destinations: {
    all: boolean;
    countries: DestinationCountry[];
    cities: string[];
  };
  priceRange: {
    min: number;
    max: number;
  };
  durationDays: {
    min: number;
    max: number;
  };
}

export interface ToursFilterSidebarProps {
  onFiltersChange: (filters: ToursFilterValues) => void;
}

const DEFAULT_FILTERS: ToursFilterValues = {
  destinations: {
    all: true,
    countries: [],
    cities: [],
  },
  priceRange: {
    min: 0,
    max: 50_000_000,
  },
  durationDays: {
    min: 1,
    max: 15,
  },
};

export function ToursFilterSidebar({ onFiltersChange }: ToursFilterSidebarProps) {
  const [filters, setFilters] = useState<ToursFilterValues>(DEFAULT_FILTERS);

  useEffect(() => {
    onFiltersChange(filters);
  }, [filters, onFiltersChange]);

  const toggleCountry = (country: DestinationCountry) => {
    setFilters((prev) => {
      const exists = prev.destinations.countries.includes(country);
      const countries = exists
        ? prev.destinations.countries.filter((c) => c !== country)
        : [...prev.destinations.countries, country];
      return {
        ...prev,
        destinations: {
          ...prev.destinations,
          all: countries.length === 0,
          countries,
        },
      };
    });
  };

  const toggleCity = (city: string) => {
    setFilters((prev) => {
      const exists = prev.destinations.cities.includes(city);
      const cities = exists
        ? prev.destinations.cities.filter((c) => c !== city)
        : [...prev.destinations.cities, city];
      return {
        ...prev,
        destinations: {
          ...prev.destinations,
          all:
            prev.destinations.countries.length === 0 &&
            (cities.length === 0 ? prev.destinations.all : false),
          cities,
        },
      };
    });
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  return (
    <Box component="aside" className="w-full md:w-[300px] flex-shrink-0 flex flex-col gap-6">
      {/* Mobile header */}
      <Group
        justify="space-between"
        align="center"
        pb="sm"
        className="md:hidden border-b border-slate-200 dark:border-slate-700"
      >
        <Text fw={700} fz="lg">
          Bộ lọc tìm kiếm
        </Text>
      </Group>

      <Stack gap="lg" className="hidden md:flex">
        <Card radius="lg" shadow="sm" withBorder padding="lg">
          <Stack gap="lg">
            {/* Title */}
            <Group gap="xs" align="center">
              <IconAdjustmentsHorizontal size={20} stroke={2} className="text-primary" />
              <Title order={4} fz="lg">
                Lọc tìm kiếm
              </Title>
            </Group>

            {/* Destinations */}
            <Stack gap={8}>
              <Text fz="xs" fw={700} tt="uppercase" c="dimmed" style={{ letterSpacing: '0.08em' }}>
                Điểm đến
              </Text>
              <Checkbox
                label="Tất cả"
                checked={filters.destinations.all}
                onChange={() => setFilters(DEFAULT_FILTERS)}
                size="sm"
              />
              <Checkbox
                label="Việt Nam"
                checked={filters.destinations.countries.includes('vietnam')}
                onChange={() => toggleCountry('vietnam')}
                size="sm"
              />
              <Stack gap={4} pl="md" style={{ borderLeft: '2px solid #e5e7eb' }}>
                {['Hạ Long', 'Đà Nẵng', 'Phú Quốc'].map((city) => (
                  <Checkbox
                    key={city}
                    label={city}
                    size="xs"
                    checked={filters.destinations.cities.includes(city)}
                    onChange={() => toggleCity(city)}
                  />
                ))}
              </Stack>
              <Checkbox
                label="Trung Quốc"
                checked={filters.destinations.countries.includes('china')}
                onChange={() => toggleCountry('china')}
                size="sm"
              />
              <Stack gap={4} pl="md" style={{ borderLeft: '2px solid #e5e7eb' }}>
                {['Bắc Kinh', 'Phượng Hoàng Cổ Trấn'].map((city) => (
                  <Checkbox
                    key={city}
                    label={city}
                    size="xs"
                    checked={filters.destinations.cities.includes(city)}
                    onChange={() => toggleCity(city)}
                  />
                ))}
              </Stack>
            </Stack>

            <Divider />

            {/* Price range */}
            <Stack gap={10}>
              <Text fz="xs" fw={700} tt="uppercase" c="dimmed" style={{ letterSpacing: '0.08em' }}>
                Khoảng giá (VND)
              </Text>
              <RangeSlider
                min={0}
                max={50_000_000}
                step={500_000}
                value={[filters.priceRange.min, filters.priceRange.max]}
                onChange={([min, max]) =>
                  setFilters((prev) => ({
                    ...prev,
                    priceRange: { min, max },
                  }))
                }
                color="blue"
                size="sm"
              />
              <Group justify="space-between" fz="xs" c="dimmed">
                <Text>{filters.priceRange.min.toLocaleString('vi-VN')}đ</Text>
                <Text>{filters.priceRange.max.toLocaleString('vi-VN')}đ+</Text>
              </Group>
            </Stack>

            <Divider />

            {/* Duration */}
            <Stack gap={10}>
              <Text fz="xs" fw={700} tt="uppercase" c="dimmed" style={{ letterSpacing: '0.08em' }}>
                Thời gian (Ngày)
              </Text>
              <Slider
                min={1}
                max={15}
                value={filters.durationDays.max}
                onChange={(value) =>
                  setFilters((prev) => ({
                    ...prev,
                    durationDays: {
                      ...prev.durationDays,
                      max: value,
                    },
                  }))
                }
                marks={[
                  { value: 1, label: '1' },
                  { value: filters.durationDays.max, label: `${filters.durationDays.max}` },
                  { value: 15, label: '15' },
                ]}
                color="blue"
                size="sm"
              />
              <Group justify="space-between" fz="xs" c="dimmed">
                <Text>1 ngày</Text>
                <Text>15 ngày+</Text>
              </Group>
            </Stack>

            <Button
              variant="light"
              color="gray"
              radius="md"
              size="sm"
              fullWidth
              mt="sm"
              onClick={resetFilters}
            >
              Xóa bộ lọc
            </Button>
          </Stack>
        </Card>

        {/* Promo card (giữ nguyên style ảnh) */}
        <div className="relative rounded-xl overflow-hidden h-64 shadow-md group">
          <img
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            data-alt="Golden Bridge in Da Nang held by giant stone hands"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGwGHQaJ2oeQ3bJXQvOZewrT2y-A9RNW10GsWFU2ROB_6QjAsS5Myh7TZQp__slOW-HJM8A_cs8_dDAA7__k12fyS-O4KLNErM0MJ4j6txJRVMkLig3FUhcFOOw1KUI4bQxCM3FW1wbt4YAwOZFrIPEYCFAw_TntWMYy88vOJOBrljvA53huB88BmqKnqAkI30yZNdqQ98U-0Olu_Ytvr9GcC9_4kXgS2M_KphQdJMNj7IHuacz2ZzLfdsSgekZuNHF0zFUefwiTs"
            alt="Golden Bridge in Da Nang held by giant stone hands"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-5">
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded w-fit mb-2">
              HOT DEAL
            </span>
            <h4 className="text-white font-bold text-lg leading-tight">Combo Đà Nẵng 3N2Đ</h4>
            <p className="text-white/80 text-sm mt-1">Chỉ từ 2.990.000đ</p>
          </div>
        </div>
      </Stack>
    </Box>
  );
}
