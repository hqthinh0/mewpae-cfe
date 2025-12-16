'use client';

import { useMemo, useState } from 'react';
import { ToursHeroSearch } from '@/app/components/Tours/ToursHeroSearch';
import {
  ToursFilterSidebar,
  ToursFilterValues,
} from '@/app/components/Tours/ToursFilterSidebar';
import { ToursList } from '@/app/components/Tours/ToursList';
import { ToursNewsletter } from '@/app/components/Tours/ToursNewsletter';
import { MOCK_TOURS, SEARCH_SUGGESTIONS } from '@/app/components/Tours/mockToursData';

export function ToursPageClient() {
  const [keyword, setKeyword] = useState('');
  const [filters, setFilters] = useState<ToursFilterValues | null>(null);

  const handleSearch = (value: string) => {
    setKeyword(value);
  };

  const filteredTours = useMemo(() => {
    let data = [...MOCK_TOURS];

    if (keyword.trim()) {
      const lower = keyword.toLowerCase();
      data = data.filter(
        (tour) =>
          tour.title.toLowerCase().includes(lower) ||
          tour.location.toLowerCase().includes(lower) ||
          tour.city.toLowerCase().includes(lower),
      );
    }

    if (filters) {
      const { destinations, priceRange, durationDays } = filters;
      if (!destinations.all) {
        if (destinations.countries.length > 0) {
          data = data.filter((tour) => destinations.countries.includes(tour.country));
        }
        if (destinations.cities.length > 0) {
          data = data.filter((tour) => destinations.cities.includes(tour.city));
        }
      }

      data = data.filter(
        (tour) =>
          tour.price >= priceRange.min &&
          tour.price <= priceRange.max &&
          tour.durationDays >= durationDays.min &&
          tour.durationDays <= durationDays.max,
      );
    }

    return data;
  }, [keyword, filters]);

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark font-display text-[#0d171b] dark:text-white">
      <ToursHeroSearch
        initialKeyword={keyword}
        suggestions={SEARCH_SUGGESTIONS}
        onSearch={handleSearch}
      />

      <div className="layout-container flex flex-col md:flex-row max-w-[1280px] mx-auto w-full px-4 md:px-10 py-8 gap-8">
        <ToursFilterSidebar onFiltersChange={setFilters} />
        <ToursList tours={filteredTours} />
      </div>

      <ToursNewsletter />
    </div>
  );
}


