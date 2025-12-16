'use client';

import React from 'react';
import { Container, Title, Text, SimpleGrid, Box, Stack, Card, Divider } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import Image from 'next/image';

interface AboutItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface AboutUsProps {
  sectionTitle: string;
  mainHeading: string;
  subHeading: string;
  description: string;
  items: AboutItem[];
  imageUrl: string;
}

export function AboutUs({
  sectionTitle,
  mainHeading,
  subHeading,
  description,
  items,
  imageUrl,
}: AboutUsProps) {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <Box py={{ base: 40, md: 80 }} bg="#f8fafc">
      <Container size="xl">
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing={{ base: 32, md: 60 }}>
          {/* Left Side - Content */}
          <Stack gap="xl">
            {/* Section Title */}
            <Box>
              <Divider
                w="25%"
                my="xs"
                label={
                  <Text
                    size="sm"
                    fw={600}
                    c="#0f75ff"
                    tt="uppercase"
                    style={{ letterSpacing: '2px' }}
                  >
                    {sectionTitle}
                  </Text>
                }
                labelPosition="right"
                color="#0f75ff"
              />
              <Title
                order={2}
                size={isMobile ? 28 : 40}
                fw={700}
                c="dark"
                style={{ lineHeight: 1.3 }}
              >
                {mainHeading}
              </Title>
              <Title
                order={2}
                size={isMobile ? 28 : 40}
                fw={700}
                c="dark"
                style={{ lineHeight: 1.3 }}
              >
                {subHeading}
              </Title>
              <Text size={isMobile ? 'sm' : 'md'} c="dimmed" style={{ lineHeight: 1.8 }}>
                {description}
              </Text>
            </Box>

            {/* Items Grid */}
            <SimpleGrid
              cols={{ base: 1, sm: 2 }}
              spacing={{ base: 'md', md: 'lg' }}
              style={{ order: isMobile ? 0 : 1 }}
            >
              {items.map((item, index) => (
                <Card
                  key={index}
                  shadow="sm"
                  padding="lg"
                  radius="md"
                  withBorder
                  style={{
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '';
                  }}
                >
                  <Stack gap="sm">
                    <Box
                      style={{
                        display: 'inline-flex',
                        padding: '12px',
                        borderRadius: '50%',
                        backgroundColor: '#dbeafe',
                        color: '#38b0ef',
                        width: '50px',
                        height: '50px',
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Text size="lg" fw={700} c="dark">
                      {item.title}
                    </Text>
                    <Text size="sm" c="dimmed" style={{ lineHeight: 1.6 }}>
                      {item.description}
                    </Text>
                  </Stack>
                </Card>
              ))}
            </SimpleGrid>
          </Stack>

          {/* Right Side - Image */}
          <Box
            style={{
              position: 'relative',
              height: isMobile ? '280px' : '500px',
              width: '100%',
              maxWidth: 600,
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
              transformOrigin: 'center',
              transform: isMobile ? 'none' : 'translateX(50px) rotate(4deg)',
              margin: isMobile ? '0 auto' : undefined,
              order: isMobile ? 1 : 0,
            }}
          >
            <Image src={imageUrl} alt={mainHeading} fill style={{ objectFit: 'cover' }} priority />
          </Box>
        </SimpleGrid>
      </Container>
    </Box>
  );
}
