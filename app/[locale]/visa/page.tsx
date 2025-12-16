'use client';

import {
  Container,
  Title,
  Text,
  Stack,
  Box,
  Grid,
  Card,
  GridCol,
  Group,
  Button,
  ThemeIcon,
  Paper,
  Anchor,
  SimpleGrid,
  Stepper,
  StepperStep,
  Flex,
  Divider,
} from '@mantine/core';
import {
  IconCheck,
  IconArrowRight,
  IconUserCheck,
  IconHeadset,
  IconLock,
  IconChartBar,
  IconChevronDown,
  IconMessageCircle,
  IconFileText,
  IconSend,
  IconPlaneArrival,
} from '@tabler/icons-react';
import {
  SectionVisaServiceCard,
  type VisaCardData,
} from '@/app/components/SectionVisaServiceCard/SectionVisaServiceCard';
import { SectionVisaHero } from '@/app/components/SectionVisaHero/SectionVisaHero';
import { useTranslations } from 'next-intl';

import { HiIdentification, HiBriefcase, HiWallet } from 'react-icons/hi2';

const items = [
  {
    icon: HiIdentification,
    title: 'Giấy tờ cá nhân',
    desc: 'Hộ chiếu gốc (còn hạn 6 tháng), ảnh thẻ, CCCD, Hộ khẩu...',
  },
  {
    icon: HiBriefcase,
    title: 'Chứng minh công việc',
    desc: 'Hợp đồng lao động, đơn xin nghỉ phép, bảng lương 3 tháng...',
  },
  {
    icon: HiWallet,
    title: 'Chứng minh tài chính',
    desc: 'Sổ tiết kiệm, sao kê ngân hàng, giấy tờ sở hữu nhà đất/xe...',
  },
];

const services = [
  {
    service: 'Visa du lịch (Basic)',
    price: '50 USD',
  },
  {
    service: 'Visa thương mại',
    price: '80 USD',
  },
  {
    service: 'Visa khẩn (Urgent)',
    price: '120 USD',
  },
  {
    service: 'Công văn nhập cảnh VN',
    price: '25 USD',
  },
];

const FeatureGrid = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) => {
  return (
    <Paper p="lg" radius="md" withBorder style={{ background: '#f8f9fa' }}>
      <Stack gap="xs">
        <ThemeIcon size={48} radius="md" color="#0f75ff" variant="light">
          {icon}
        </ThemeIcon>
        <Text c="#000" size="xl" fw={700}>
          {title}
        </Text>
        <Text size="xs" c="#5c8ba3">
          {description}
        </Text>
      </Stack>
    </Paper>
  );
};

const DescriptionCard = ({ title }: { title: string }) => {
  return (
    <Group gap="sm">
      <ThemeIcon color="blue" size="sm" radius="xl">
        <IconCheck size={14} />
      </ThemeIcon>
      <Text c="#000" size="sm">
        {title}
      </Text>
    </Group>
  );
};

export default function VisaPage({}) {
  const t = useTranslations('visa');
  const visaCards: VisaCardData[] = [
    {
      title: t('pageVisa.visaCards.vietnam.title'),
      description: t('pageVisa.visaCards.vietnam.description'),
      image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=400&h=300&fit=crop',
      badgeText: t('pageVisa.visaCards.vietnam.badge'),
      buttonColor: '#dcfce7',
      txtColor: '#1c8543',
    },
    {
      title: t('pageVisa.visaCards.china.title'),
      description: t('pageVisa.visaCards.china.description'),
      image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400&h=300&fit=crop',
      badgeText: t('pageVisa.visaCards.china.badge'),
      buttonColor: '#fef9c3',
      txtColor: '#a16207',
    },
    {
      title: t('pageVisa.visaCards.korea.title'),
      description: t('pageVisa.visaCards.korea.description'),
      image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=400&h=300&fit=crop',
      badgeText: t('pageVisa.visaCards.korea.badge'),
      buttonColor: '#dbeafe',
      txtColor: '#315edc',
    },
    {
      title: t('pageVisa.visaCards.japan.title'),
      description: t('pageVisa.visaCards.japan.description'),
      image: 'https://images.unsplash.com/photo-1542640244-7e672d6cef4e?w=400&h=300&fit=crop',
      badgeText: t('pageVisa.visaCards.japan.badge'),
      buttonColor: '#f3e8ff',
      txtColor: '#7e22ce',
    },
  ];

  return (
    <>
      {/* // Ty sTART */}
      <SectionVisaHero
        backgroundImage={
          'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&h=1080&fit=crop'
        }
      />

      <Container size="xl" py={80}>
        <Grid gutter="xl">
          <GridCol span={{ base: 12, md: 6 }}>
            <Stack gap="lg">
              <Title className="text-black" order={2} size="h2" fw={700}>
                {t('pageVisa.whyChooseUs.title')}
              </Title>
              <Text size="md" c="#5c8ba3">
                {t('pageVisa.whyChooseUs.description')}
              </Text>
              <Stack gap="sm">
                <DescriptionCard title={t('pageVisa.whyChooseUs.benefits.fastProcess')} />
                <DescriptionCard title={t('pageVisa.whyChooseUs.benefits.refund')} />
                <DescriptionCard title={t('pageVisa.whyChooseUs.benefits.homeDelivery')} />
              </Stack>

              <Anchor
                href="#"
                size="sm"
                c="blue"
                style={{
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                {t('pageVisa.whyChooseUs.learnMore')}
                <IconArrowRight size={16} />
              </Anchor>
            </Stack>
          </GridCol>

          <GridCol span={{ base: 12, md: 6 }}>
            <SimpleGrid cols={2} spacing="md">
              <FeatureGrid
                icon={<IconUserCheck size={24} />}
                title={t('pageVisa.features.successRate.title')}
                description={t('pageVisa.features.successRate.description')}
              />

              <FeatureGrid
                icon={<IconHeadset size={24} />}
                title={t('pageVisa.features.support247.title')}
                description={t('pageVisa.features.support247.description')}
              />

              <FeatureGrid
                icon={<IconLock size={24} />}
                title={t('pageVisa.features.security.title')}
                description={t('pageVisa.features.security.description')}
              />

              <FeatureGrid
                icon={<IconChartBar size={24} />}
                title={t('pageVisa.features.transparent.title')}
                description={t('pageVisa.features.transparent.description')}
              />
            </SimpleGrid>
          </GridCol>
        </Grid>
      </Container>
      <Box py={60} style={{ background: '#f8f9fa' }}>
        <Container size="xl">
          <Stack gap="xl">
            <Stack gap="xs" align="center">
              <Title order={2} size="h2" c="#000" ta="center">
                {t('pageVisa.popularVisas.title')}
              </Title>
              <Text size="md" c="#5c8ba3" ta="center" maw={700}>
                {t('pageVisa.popularVisas.description')}
              </Text>
            </Stack>

            <Grid gutter="lg">
              {visaCards?.map((card, index) => (
                <SectionVisaServiceCard key={index} data={card} />
              ))}
            </Grid>

            <Box style={{ display: 'flex', justifyContent: 'center' }}>
              <Button
                variant="outline"
                color={'#888888'}
                size="md"
                rightSection={<IconChevronDown size={16} />}
              >
                {t('pageVisa.popularVisas.viewAllCountries')}
              </Button>
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* //Ty end */}

      {/* //Thinh Start */}
      <Box bg={'white'} className="pt-10">
        <Stack gap="lg" align="center" className="mb-10">
          <Title order={2}>{t('cta.title')}</Title>
          <Text size="lg" c="dimmed">
            {t('cta.description')}
          </Text>
        </Stack>
        {/* <Stepper active={-1} labelPosition="bottom" className=""> */}
        {/* <StepperStep
              label="Step 1"
              description="Create an accountsssssssssss sssssssssss ssssssssssss"
            />
            <StepperStep label="Step 2" description="Verify email" />
            <StepperStep label="Step 3" description="Get full access" />
            <StepperStep label="Step 3" description="Get full access" />
          </Stepper> */}

        <Stepper
          active={-1}
          className=""
          styles={{
            root: { maxWidth: 1920, margin: '0 auto' },

            // mỗi step xếp dọc: icon trên, text dưới
            step: {
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            },

            // icon tròn như hình
            stepIcon: {
              borderWidth: 2,
              boxShadow: '0 8px 18px rgba(0,0,0,0.10)',
            },

            // phần text luôn bắt đầu cùng một vị trí => icon thẳng hàng
            stepBody: {
              marginTop: 16,
              minHeight: 110, // ⭐ giữ các icon luôn thẳng hàng dù text step nào dài
              maxWidth: 230,
            },

            stepLabel: { fontWeight: 700, fontSize: 18, lineHeight: 1.2 },
            stepDescription: {
              marginTop: 8,
              color: 'var(--mantine-color-blue-6)',
              whiteSpace: 'normal',
              wordBreak: 'break-word',
              lineHeight: 1.4,
              fontSize: 14,
            },

            // line nối ngang chạy qua giữa icon
            separator: {
              top: 28, // = size/2 để nằm giữa icon
              borderTopWidth: 2,
              borderColor: 'var(--mantine-color-gray-3)',
            },
          }}
        >
          <StepperStep
            icon={
              <ThemeIcon
                size={48} // kích thước vòng tròn
                radius="xl" // tròn
                variant="light" // light | filled | outline
                bg={'#2badee'}
              >
                <IconMessageCircle color="white" size={26} />
              </ThemeIcon>
            }
            label="1. Tư vấn & Tiếp nhận"
            description="Liên hệ để được tư vấn loại visa phù hợp và đánh giá tỷ lệ đậu."
          />
          <StepperStep
            icon={
              <ThemeIcon
                size={48} // kích thước vòng tròn
                radius="xl" // tròn
                variant="light" // light | filled | outline
                bg={'#2badee'}
              >
                <IconFileText color="white" size={26} />
              </ThemeIcon>
            }
            label="2. Chuẩn bị hồ sơ"
            description="Chúng tôi hỗ trợ hoàn thiện giấy tờ, dịch thuật và công chứng."
          />
          <StepperStep
            icon={
              <ThemeIcon
                size={48} // kích thước vòng tròn
                radius="xl" // tròn
                variant="light" // light | filled | outline
                bg={'#2badee'}
              >
                <IconSend color="white" size={26} />
              </ThemeIcon>
            }
            label="3. Nộp hồ sơ"
            description="Đại diện khách hàng nộp hồ sơ tại Đại sứ quán/Lãnh sự quán."
          />
          <StepperStep
            icon={
              <ThemeIcon size={48} radius="xl" variant="light" bg={'#2badee'}>
                <IconPlaneArrival color="white" size={26} />
              </ThemeIcon>
            }
            label="4. Nhận kết quả"
            description="Nhận visa và passport trả về tận nhà hoặc tại văn phòng."
          />
        </Stepper>
      </Box>

      <Box className="pt-10">
        <Container size="xl">
          <Grid>
            <GridCol span={{ base: 12, sm: 6, md: 6 }}>
              <Stack gap="lg" className="mb-10">
                <Title order={2}>{t('cta.title')}</Title>
              </Stack>
              {items.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Card key={index} shadow="sm" withBorder className="mt-5">
                    <Flex gap="xl" align="center">
                      <Icon size={26} color="#3B82F6" />
                      <Box>
                        <Text fw={600} size="lg">
                          {item.title}
                        </Text>
                        <Text size="sm">{item.desc}</Text>
                      </Box>
                    </Flex>
                  </Card>
                );
              })}
            </GridCol>

            <GridCol span={{ base: 12, sm: 6, md: 6 }}>
              <Stack gap="lg" className="mb-10">
                <Title order={2}>{t('cta.title')}</Title>
              </Stack>
              <Card radius="lg" withBorder shadow="sm" p={0}>
                {/* Header */}
                <Flex
                  justify="space-between"
                  px="md"
                  py="sm"
                  bg="#f7fafc"
                  style={{ borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
                >
                  <Text fw={600}>Loại dịch vụ</Text>
                  <Text fw={600}>Mức phí (từ)</Text>
                </Flex>

                {services.map((item, index) => (
                  <Box key={index}>
                    <Flex justify="space-between" px="md" py="sm">
                      <Text c="dimmed">{item.service}</Text>
                      <Text fw={600} c="blue">
                        {item.price}
                      </Text>
                    </Flex>
                    {index !== services.length - 1 && <Divider />}
                  </Box>
                ))}

                {/* Footer note */}
                <Box className="p-2.5">
                  <Text size="sm" c="dimmed" className="text-center p-4 mt-4" bg="#f7fafc">
                    * Chi phí chưa bao gồm lệ phí sứ quán. Liên hệ để có báo giá chính xác.
                  </Text>
                </Box>
              </Card>
            </GridCol>
          </Grid>
        </Container>
      </Box>

      {/* //Thinh end */}
    </>
  );
}
