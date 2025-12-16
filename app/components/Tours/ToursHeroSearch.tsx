'use client';

import { useCallback, useState, KeyboardEvent, FormEvent } from 'react';
import { Box, Button, Container, Group, Paper, Stack, Text, Title } from '@mantine/core';
import { TextInput } from '@mantine/core';
import { IconFlame, IconArrowRight, IconSearch } from '@tabler/icons-react';

export interface ToursHeroSearchProps {
  initialKeyword?: string;
  suggestions?: string[];
  onSearch: (keyword: string) => void;
}

export function ToursHeroSearch({
  initialKeyword = '',
  suggestions = [],
  onSearch,
}: ToursHeroSearchProps) {
  const [keyword, setKeyword] = useState(initialKeyword);

  const triggerSearch = useCallback(
    (value: string) => {
      const trimmed = value.trim();
      setKeyword(trimmed);
      onSearch(trimmed);
    },
    [onSearch]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    triggerSearch(keyword);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      triggerSearch(keyword);
    }
  };

  const handleSuggestionClick = (value: string) => {
    triggerSearch(value);
  };

  return (
    <>
      {/* Promo bar */}
      <Box
        component="section"
        style={{
          backgroundImage: 'linear-gradient(to right, #f97316, #ef4444, #ec4899)',
          color: 'white',
          position: 'relative',
          zIndex: 40,
        }}
      >
        <Container size="xl" py="xs">
          <Group
            justify="space-between"
            gap="md"
            align="center"
            wrap="wrap"
            style={{ minHeight: 40 }}
          >
            <Group gap="sm" align="center" style={{ textAlign: 'left' }} wrap="nowrap">
              <Box
                visibleFrom="sm"
                style={{
                  height: 32,
                  width: 32,
                  borderRadius: 999,
                  backgroundColor: 'rgba(255,255,255,0.22)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <IconFlame size={18} stroke={1.8} color="#fed34a" />
              </Box>
              <Text size="sm" fw={500} c="white">
                <Text
                  component="span"
                  fw={700}
                  tt="uppercase"
                  mr={4}
                  style={{ color: '#fed34a', letterSpacing: '0.08em' }}
                >
                  Hè Rực Rỡ:
                </Text>
                Nhập mã{' '}
                <Box
                  component="span"
                  style={{
                    fontWeight: 700,
                    padding: '2px 6px',
                    borderRadius: 6,
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    marginInline: 4,
                  }}
                >
                  VIVUHE2024
                </Box>
                giảm ngay 1.000.000đ cho tour từ 10 triệu!
              </Text>
            </Group>
            <Button
              radius="xl"
              size="xs"
              px="md"
              fw={700}
              variant="filled"
              styles={{
                root: {
                  backgroundColor: '#ffffff',
                  color: '#b91c1c',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  paddingInline: '18px',
                },
                label: {
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                },
              }}
              rightSection={<IconArrowRight size={14} stroke={2} />}
            >
              Lấy mã ngay
            </Button>
          </Group>
        </Container>
      </Box>

      {/* Hero + search */}
      <Box component="section" pos="relative" w="100%">
        <Box
          style={{
            minHeight: 400,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem 1rem',
            backgroundImage:
              'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuB7IsmZyjFGaVoz3tam7Bz8E9qpFSQzd0KIHlhQEvLNoRQho0k5p8ZOOOcAInCnSZmayblosWmcP8GZ1ksuRZE_9T5FBoh3gkG3l065FV_Jz2LAqXMJ8rtj9_IxkDJ84cbhNoP4wJk3EQXgSuNEQSP7oVdmd6IsHxM2kWNuJmMNXKsBJGtICKYSZh8UfMphgcN1pok3SQMUerU2vK56cFgvPjC5tEDBAGpUHTiOobg15hip7S4xlX4cHX35gcsd5CDXv6sT6UoDQJQ")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <Container size="lg">
            <Stack align="center" gap="md">
              <Stack gap={4} align="center" maw={720}>
                <Title
                  order={1}
                  ta="center"
                  c="white"
                  fw={900}
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                    letterSpacing: '-0.033em',
                    textShadow: '0 12px 30px rgba(0,0,0,0.6)',
                  }}
                >
                  Khám phá vẻ đẹp Việt Nam &amp; Trung Quốc
                </Title>
                <Text
                  ta="center"
                  c="rgba(226,232,240,1)"
                  fz={{ base: 'sm', md: 'lg' }}
                  fw={500}
                  style={{ textShadow: '0 8px 24px rgba(0,0,0,0.5)' }}
                >
                  Hàng trăm tour hấp dẫn đang chờ đón bạn với giá ưu đãi nhất mùa hè này
                </Text>
              </Stack>

              {/* Search bar */}
              <Paper
                component="form"
                onSubmit={handleSubmit}
                radius="lg"
                shadow="xl"
                p={4}
                withBorder={false}
                w="100%"
                maw={600}
                mt="sm"
                bg="white"
                style={{ display: 'flex', alignItems: 'center' }}
              >
                <TextInput
                  value={keyword}
                  onChange={(e) => setKeyword(e.currentTarget.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Bạn muốn đi đâu? (e.g., Sapa, Phượng Hoàng Cổ Trấn)"
                  variant="unstyled"
                  style={{ flex: 1, color: '#0f172a' }}
                  miw={0}
                  leftSection={<IconSearch size={20} stroke={2} color="#4c809a" />}
                  leftSectionWidth={34}
                  styles={{
                    input: {
                      height: 48,
                      fontSize: 14,
                      fontWeight: 400,
                      '::placeholder': {
                        color: '#94a3b8',
                      },
                    },
                  }}
                />
                <Button
                  type="submit"
                  radius="lg"
                  size="sm"
                  px="lg"
                  style={{
                    minWidth: 100,
                    backgroundColor: '#2badee',
                  }}
                  styles={{
                    root: {
                      backgroundColor: '#2badee',
                      boxShadow: '0 8px 18px rgba(43,173,238,0.35)',
                    },
                  }}
                >
                  Tìm kiếm
                </Button>
              </Paper>

              {/* Suggestions */}
              {suggestions.length > 0 && (
                <Group gap="xs" justify="center" wrap="wrap" c="white" fw={500} fz="sm" mt={4}>
                  <Text component="span" c="rgba(255,255,255,0.9)">
                    Gợi ý:
                  </Text>
                  {suggestions.map((s) => (
                    <Button
                      key={s}
                      variant="subtle"
                      size="compact-xs"
                      onClick={() => handleSuggestionClick(s)}
                      styles={{
                        root: {
                          paddingInline: 0,
                          height: 'auto',
                          color: 'rgba(255,255,255,0.9)',
                          textDecoration: 'underline dotted',
                          textUnderlineOffset: 4,
                          background: 'transparent',
                        },
                      }}
                    >
                      {s}
                    </Button>
                  ))}
                </Group>
              )}
            </Stack>
          </Container>
        </Box>
      </Box>
    </>
  );
}
