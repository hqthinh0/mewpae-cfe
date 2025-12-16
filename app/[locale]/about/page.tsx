import { getTranslations } from 'next-intl/server';
import {
  Container,
  Title,
  Text,
  Stack,
  Box,
  SimpleGrid,
  Group,
  Button,
  AspectRatio,
  Grid,
  GridCol,
} from '@mantine/core';
import { setRequestLocale } from 'next-intl/server';
import { type Locale } from '@/i18n';
import Image from 'next/image';
import Link from 'next/link';
import IconContentCard from '@/app/components/Card/IconContentCard/IconContentCard';
import { SectionCTA } from '@/app/components/SectionCTA/SectionCTA';
export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');

  // Service icons mapping - using string identifiers that match iconMap in IconContentCard
  const serviceIcons = {
    visa: 'badge',
    hotel: 'building',
    car: 'car',
    flight: 'plane',
    tour: 'mapPin',
  };

  // Vision/Commitment icons mapping - using string identifiers
  const visionIcons = {
    vision: 'eye',
    commitment: 'users',
    motto: 'heart',
  };

  // Team member images
  const teamImages = {
    ceo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9r0nA1N5k4GLtY9pluqAE-_7DGMH3fb4JDRd2sg3kuVDPTHAe6ldM072225sUbqPc2p1_K5pNNmIU1GdY785-Cvx1WweoaKrTNvYMz221cMeR3jTfYrQVAFxDcKYqOrVxa_VEP9BeW5hiEITJF0XJjJyjRNrdMzEL1o00NAost0RjcZjMej_J3le_6kjFUuH13sUlz1bJkETTtsPWQJxXZZUhLPchPHYxBxRRYeXRsNtuzaf4cS3ciMUmxct6nzi64HBNyqk07Os',
    operations:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuASaqdOGegUyHICjZCU82T5ZJgusSgpnQce4H7s-btiGUyYbdO6SKn9oGaGCTuRoN0vVE_MbpalR2Dtr9nepEb49BarGe6dDLqspubD8Nsl_fUdl5lmNuweISS5kWguN9rQIibE_9OMw3SRN13Y9VqgOiNMDwQ4do_gDyhMT14aqdqfcQQeywrXOPc82Z4pCm9nzj3EiPAu6YwZDrVmjZX-BhKiDFVZDkJMqq33ompAV0sYzl7rbecfNNjkUNVVU0p5BqD9_5h2AlA',
    product:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC_DDRCq_N5L3ecYM-A2mqxXPp88tDEBUsPk-2reiXHjR3zMEwRszILxKjTKFDWXE97FRSEsYuTm1esBBydRr2T1BXG3TOe1AEvymqUN3x6mpIX5g-AM3Kk2Sni-VConwW8So_Sh1XJ7Xjl9sQFTk0UwSYg6HgyGPOZufc--bA4dj9JFWBV576jB-SijOJpJR0FBm3ubmYo6e-D4P-HmyUJoZVcgE-sKrH4GMxP-AoabBOl1ZXSxTyslep6BlNIvIZ5CF_Gtq47QhA',
    support:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDNn75Az8uJNwm0XPRbouPFREN0Bpxm9KBaFe4IW_bxT4g-4DNT6Vp7Y3KYMwIgNWwghBUiB8E0v0C92EESFvTrdMqSANe_nmZmnEsrvBjAXYA7oaHA5XQ-Yx-hmvZkOozQFYFc2nbyGeBYV3J_geYaaeiSfVxCwLBXQbhB4CEPyU3z-X_KAAHhg781xMBPg3SRRx9SvyzaOSXGeTqy3d56lQBBdfaU3QGMcz0otlgrCxPY1VosiWbQSDMEqRi2P4WdL7V_PSc3rAk',
  };

  // Feature images
  const featureImages = {
    dedicatedService:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBP-yX7tJ68ug1yjXETflqxBjPHSUa3tzPDK479Gvm5iJwc59ktG541T31UVKvoWPMnKByp9EUHNjoePUKTyCBLHwfQ5Us1QHX0Py6K5sExudnDL7oqKDCMwxHC8gzo4WkoPDwJ_9iwlMGg98RNHKAaEM5cubkRO-CrvlQSsKY99kJYd7lhflk5jvDkUD5BIAup016rFkZFZDBVm7KbtRawLyX7506qppiP0NBvVOWLXUGV2zRu3s3KXmQM9GO9phCxLaqnmj9rXR8',
    globalConnection:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC_GrKJLJsUikNY3Cs2E6wHG-4s5q5Z1wWV9Q8_5_7QPqqnSCl6ZPoYcdziYnBGV9pE7p6ArFryEOo0f5RlOUty_78ilJ9rjqqKVKCXGWhwaCEb1GuOK9oMMcVi8H3gQtZj6DPa2r8D4ROff7cKz7xYsZ4jlsKrAf6SgpTEym6i0FW0vZuYp04ICS2Y4r42nrDUX5GfQWVr6gOuNDu6xYXEqUhO_42UFe-SkHRGzCils9UJvE8yANTTLoGZUVVmwuMMNntW16iwgqQ',
  };

  return (
    <>
      {/* Who We Are Section */}
      <Box py={{ base: 40, md: 60 }} bg="white">
        <Container size="xl">
          <Stack gap="xl" align="center">
            <Stack gap="md" align="center" maw={720}>
              <Title
                order={1}
                size="h1"
                fw={700}
                ta="center"
                tt="uppercase"
                c="dark"
                style={{ fontSize: 'clamp(2rem, 5vw, 2.5rem)' }}
              >
                {t('whoWeAre.title')}
              </Title>
              <Text size="md" c="dimmed" ta="center" style={{ lineHeight: 1.8 }}>
                {t('whoWeAre.description.part1')}{' '}
                <Text component="strong" fw={700} inherit c="dark">
                  {t('whoWeAre.description.part2')}
                </Text>{' '}
                {t('whoWeAre.description.part3')}{' '}
                <Text component="strong" fw={700} inherit c="dark">
                  {t('whoWeAre.description.part4')}
                </Text>
                {t('whoWeAre.description.part5')}
              </Text>
            </Stack>

            {/* Features Grid */}
            <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl" mt="xl" w="100%">
              {/* Dedicated Service */}
              <Stack gap="md">
                <AspectRatio ratio={16 / 9}>
                  <Box
                    pos="relative"
                    style={{
                      borderRadius: '12px',
                      overflow: 'hidden',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                    }}
                  >
                    <Image
                      src={featureImages.dedicatedService}
                      alt={t('features.dedicatedService.imageAlt')}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </Box>
                </AspectRatio>
                <Stack gap="xs">
                  <Text size="lg" fw={700} c="dark">
                    {t('features.dedicatedService.title')}
                  </Text>
                  <Text size="sm" c="dimmed">
                    {t('features.dedicatedService.description')}
                  </Text>
                </Stack>
              </Stack>

              {/* Global Connection */}
              <Stack gap="md">
                <AspectRatio ratio={16 / 9}>
                  <Box
                    pos="relative"
                    style={{
                      borderRadius: '12px',
                      overflow: 'hidden',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                    }}
                  >
                    <Image
                      src={featureImages.globalConnection}
                      alt={t('features.globalConnection.imageAlt')}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </Box>
                </AspectRatio>
                <Stack gap="xs">
                  <Text size="lg" fw={700} c="dark">
                    {t('features.globalConnection.title')}
                  </Text>
                  <Text size="sm" c="dimmed">
                    {t('features.globalConnection.description')}
                  </Text>
                </Stack>
              </Stack>
            </SimpleGrid>
          </Stack>
        </Container>
      </Box>

      {/* Services Section */}
      <Box py={{ base: 40, md: 60 }} bg="#f8fcfd">
        <Container size="xl">
          <Stack gap="xl">
            <Stack gap="md" align="center">
              <Title
                order={2}
                size="h1"
                fw={700}
                ta="center"
                tt="uppercase"
                c="dark"
                style={{ fontSize: 'clamp(2rem, 5vw, 2.5rem)' }}
              >
                {t('services.title')}
              </Title>
              <Text size="md" c="dimmed" ta="center" maw={720}>
                {t('services.description')}
              </Text>
            </Stack>

            <SimpleGrid cols={{ base: 1, md: 2, lg: 3 }} spacing="lg">
              {(['visa', 'hotel', 'car', 'flight', 'tour'] as const).map((serviceKey) => {
                const iconName = serviceIcons[serviceKey];
                return (
                  <IconContentCard
                    key={serviceKey}
                    icon={iconName}
                    title={t(`services.items.${serviceKey}.title`)}
                    description={t(`services.items.${serviceKey}.description`)}
                    shadow="sm"
                    padding="xl"
                    radius="md"
                    withBorder
                    iconColor="#2cacee"
                    iconSize={28}
                    iconBackgroundColor="#e3f4fb"
                    iconWrapperSize={48}
                    iconWrapperShape="circle"
                    titleSize="xl"
                    titleWeight={700}
                    titleColor="dark"
                    descriptionSize="sm"
                    descriptionColor="#4a8094"
                    hoverTransform="translateY(-4px)"
                    hoverShadow="0 4px 12px rgba(0,0,0,0.15)"
                    style={{
                      width: '100%',
                      height: '100%',
                    }}
                  />
                );
              })}
            </SimpleGrid>
          </Stack>
        </Container>
      </Box>

      {/* Vision & Commitment Section */}
      <Box py={{ base: 40, md: 60 }} bg="white">
        <Container size="xl">
          <Stack gap="xl">
            <Stack gap="md" align="center">
              <Title
                order={2}
                size="h1"
                fw={700}
                ta="center"
                tt="uppercase"
                c="dark"
                style={{ fontSize: 'clamp(2rem, 5vw, 2.5rem)' }}
              >
                {t('visionCommitment.title')}
              </Title>
              <Text size="md" c="dimmed" ta="center" maw={720}>
                {t('visionCommitment.description')}
              </Text>
            </Stack>

            <SimpleGrid cols={{ base: 1, md: 3 }} spacing={{ base: 'md', md: 'lg' }}>
              {(['vision', 'commitment', 'motto'] as const).map((key) => {
                const iconName = visionIcons[key];
                return (
                  <IconContentCard
                    key={key}
                    icon={iconName}
                    title={t(`visionCommitment.items.${key}.title`)}
                    description={t(`visionCommitment.items.${key}.description`)}
                    shadow="sm"
                    padding="xl"
                    radius="md"
                    withBorder
                    iconColor="#2cacee"
                    iconSize={28}
                    iconBackgroundColor="#e3f4fb"
                    iconWrapperSize={48}
                    iconWrapperShape="circle"
                    titleSize="xl"
                    titleWeight={700}
                    titleColor="dark"
                    descriptionSize="sm"
                    descriptionColor="#4a8094"
                    hoverTransform="translateY(-4px)"
                    hoverShadow="0 4px 12px rgba(0,0,0,0.15)"
                    style={{
                      backgroundColor: '#f8fcfd',
                    }}
                  />
                );
              })}
            </SimpleGrid>
          </Stack>
        </Container>
      </Box>

      {/* Team Section */}
      <Box py={{ base: 40, md: 60 }} bg="#f8fcfd">
        <Container size="xl">
          <Stack gap="xl">
            <Stack gap="md" align="center">
              <Title
                order={2}
                size="h1"
                fw={700}
                ta="center"
                c="dark"
                style={{ fontSize: 'clamp(2rem, 5vw, 2.5rem)' }}
              >
                {t('team.title')}
              </Title>
              <Text size="md" c="dimmed" ta="center" maw={720}>
                {t('team.description')}
              </Text>
            </Stack>

            <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing={{ base: 'md', md: 'lg' }}>
              {(['ceo', 'operations', 'product', 'support'] as const).map((memberKey) => (
                <Stack key={memberKey} align="center" gap="md">
                  <Box
                    pos="relative"
                    w={128}
                    h={128}
                    style={{
                      borderRadius: '50%',
                      overflow: 'hidden',
                      border: '4px solid white',
                      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    }}
                  >
                    <Image
                      src={teamImages[memberKey]}
                      alt={t(`team.members.${memberKey}.imageAlt`)}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </Box>
                  <Stack gap="xs" align="center">
                    <Text size="lg" fw={700} c="dark" ta="center">
                      {t(`team.members.${memberKey}.name`)}
                    </Text>
                    <Text size="sm" fw={500} c="#2cacee" ta="center">
                      {t(`team.members.${memberKey}.position`)}
                    </Text>
                  </Stack>
                </Stack>
              ))}
            </SimpleGrid>
          </Stack>
        </Container>
      </Box>

      {/* CTA Section */}
      <SectionCTA t={t} locale={locale} />
    </>
  );
}
