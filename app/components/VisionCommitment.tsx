'use client';

import { Container, Title, Text, SimpleGrid, Box, Stack, Card, Center } from '@mantine/core';

interface CommitmentItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface VisionCommitmentProps {
  sectionTitle: string;
  mainHeading: string;
  description: string;
  commitments: CommitmentItem[];
}

export function VisionCommitment({
  sectionTitle,
  mainHeading,
  description,
  commitments,
}: VisionCommitmentProps) {
  return (
    <Box py={80} bg="white">
      <Container size="xl">
        {/* Header */}
        <Stack align="center" gap="md" mb={60}>
          {/* <Text size="sm" fw={600} c="ft" tt="uppercase" style={{ letterSpacing: '2px' }}>
            {sectionTitle}
          </Text> */}
          <Title order={2} size="2.5rem" fw={700} c="dark" ta="center" style={{ lineHeight: 1.3 }}>
            {mainHeading}
          </Title>
          <Text size="md" c="dimmed" ta="center" maw={700} style={{ lineHeight: 1.8 }}>
            {description}
          </Text>
        </Stack>

        {/* Commitments Grid */}
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="xl">
          {commitments.map((item, index) => (
            <Card
              key={index}
              shadow="sm"
              padding="xl"
              radius="md"
              withBorder
              style={{
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                borderColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(14, 36, 129, 0.15)';
                e.currentTarget.style.borderColor = 'var(--mantine-color-ft-3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '';
                e.currentTarget.style.borderColor = 'transparent';
              }}
            >
              <Stack align="center" gap="md">
                {/* Icon Circle */}
                <Center
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--mantine-color-ft-0)',
                    color: 'var(--mantine-color-ft-6)',
                  }}
                >
                  {item.icon}
                </Center>

                {/* Title */}
                <Text size="lg" fw={700} c="dark" ta="center">
                  {item.title}
                </Text>

                {/* Description */}
                <Text size="sm" c="dimmed" ta="center" style={{ lineHeight: 1.6 }}>
                  {item.description}
                </Text>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
