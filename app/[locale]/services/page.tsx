import { getTranslations } from 'next-intl/server';
import { Container, Title, Text, Stack, Box, Grid, Card, Group, Badge } from '@mantine/core';
import { setRequestLocale } from 'next-intl/server';
import { type Locale } from '@/i18n';
import { IconPlane, IconMapPin, IconFileText } from '@tabler/icons-react';

export default async function ServicesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tServices = await getTranslations('services');
  const tHeader = await getTranslations('header');

  const services = [
    {
      icon: IconMapPin,
      title: tHeader('services.tours'),
      description: 'Tour du lịch trong nước và quốc tế với nhiều lựa chọn',
      color: 'blue',
    },
    {
      icon: IconPlane,
      title: tHeader('services.flights'),
      description: 'Đặt vé máy bay giá tốt nhất với nhiều hãng hàng không',
      color: 'green',
    },
    // {
    //   icon: HotelIcon as any,
    //   title: tHeader('services.hotels'),
    //   description: 'Khách sạn và resort từ bình dân đến cao cấp',
    //   color: 'orange',
    // },
    {
      icon: IconFileText,
      title: tHeader('services.visa'),
      description: 'Dịch vụ làm visa nhanh chóng và chuyên nghiệp',
      color: 'ft',
    },
  ];

  return (
    <Box py="xl">
      <Container size="xl">
        <Stack gap="xl">
          <Stack gap="md">
            <Title order={1} size="h2" fw={700}>
              {tServices('title')}
            </Title>
            <Text size="lg" c="dimmed">
              {tServices('description')}
            </Text>
          </Stack>

          <Grid>
            {services.map((service, index) => (
              <Grid.Col key={index} span={{ base: 12, sm: 6, md: 3 }}>
                <Card shadow="sm" padding="lg" radius="md" withBorder h="100%">
                  <Stack gap="md">
                    <Group>
                      <service.icon size={32} color="#0E2481" />
                      <Badge color={service.color} variant="light">
                        {service.title}
                      </Badge>
                    </Group>
                    <Text size="sm" c="dimmed">
                      {service.description}
                    </Text>
                  </Stack>
                </Card>
              </Grid.Col>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
}
