import { getTranslations } from 'next-intl/server';
import {
  Container,
  Text,
  Stack,
  Anchor,
  Box,
  TextInput,
  Textarea,
  Select,
  Button,
  Grid,
  GridCol,
  Paper,
} from '@mantine/core';
import { setRequestLocale } from 'next-intl/server';
import { type Locale } from '@/i18n';
import { HeroBanner } from '@/app/components/SectionBanner/SectionBannerImages/BannerImages';
import { RiMapPin2Fill } from 'react-icons/ri';
import { FaPhone, FaFacebook } from 'react-icons/fa';
import { FaSquareInstagram } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');

  return (
    <Box py="xl">
      <HeroBanner
        backgroundImage="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&h=1080&fit=crop"
        title={t('description')}
        content={t('description')}
      />
      <Container size='xl'>
          <Grid mt={20} >
            <GridCol span={{ base: 12, md: 4 }} >
              <Paper p="lg" withBorder shadow="md" h="100%">
                <Stack gap="md">
                  <Box>
                    <Text fw={600} size="xl" c="black" mb={4}>
                      {t('infomation')}
                    </Text>
                    <Text c="#52859d">{t('titleInfomation')}</Text>
                  </Box>
                  <Box className="flex gap-2.5 mt-2.5">
                    <Box className="bg-[#e9f7fd] flex items-center justify-center p-2.5 rounded max-h-12">
                      <RiMapPin2Fill color="#2badee" size={20} />
                    </Box>
                    <Box>
                      <Text fw={600} size="sm" c="black" mb={4}>
                        {t('info.address')}
                      </Text>
                      <Text c="#52859d">
                        58 Hoài Thanh, Phường Mỹ An, Quận Ngũ Hành Sơn, Thành phố Đà Nẵng
                      </Text>
                    </Box>
                  </Box>
                  <Box className="flex gap-2.5  mt-2.5">
                    <Box className="bg-[#e9f7fd] flex items-center justify-center p-2.5 rounded max-h-12">
                      <FaPhone color="#2badee" size={20} />
                    </Box>
                    <Box>
                      <Text fw={600} size="sm" c="black" mb={4}>
                        {t('info.phone')}
                      </Text>
                      <Text c="#52859d">0979 880 333</Text>
                      <Text c="#52859d">Thứ 2 - Thứ 7: 8:00 - 17:30</Text>
                    </Box>
                  </Box>
                  <Box className="flex gap-2.5  mt-2.5">
                    <Box className="bg-[#e9f7fd] flex items-center justify-center p-2.5 rounded max-h-12">
                      <MdEmail color="#2badee" size={20} />
                    </Box>
                    <Box>
                      <Text fw={600} size="sm" c="black" mb={4}>
                        {t('info.email')}
                      </Text>
                      <Text c="#52859d">mewpaetravel888@gmail.com</Text>
                    </Box>
                  </Box>
                </Stack>
                <Box className="border-t py-5 mt-5">
                  <Text fw={600} size="sm" c="black" mb={4}>
                    {t('connectForme')}
                  </Text>
                  <Box className="flex gap-2.5  mt-2.5">
                    <Anchor
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#e9f7fd] flex items-center justify-center p-2.5 rounded max-h-12"
                    >
                      <FaFacebook color="#2badee" size={20} />
                    </Anchor>
                    <Anchor
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#e9f7fd] flex items-center justify-center p-2.5 rounded max-h-12"
                    >
                      <FaSquareInstagram color="#2badee" size={20} />
                    </Anchor>
                  </Box>
                </Box>
              </Paper>
            </GridCol>
            <GridCol span={{ base: 12, md: 8 }} >
              <Paper p="lg" withBorder shadow="md" h="100%">
                <Box>
                  <Text fw={600} size="xl" c="black" mb={4}>
                    {t('requestForConsultation')}
                  </Text>
                  <Text c="#52859d">{t('pleaseInputInformation')}</Text>
                </Box>
                <Stack gap="md">
                  <Grid gutter="md" mt="md">
                    <GridCol span={{ base: 12, md: 6 }}>
                      <TextInput
                        className="w-full"
                        label={t('form.fullName')}
                        placeholder={t('form.fullName')}
                        required
                      />
                    </GridCol>
                    <GridCol span={{ base: 12, md: 6 }}>
                      <TextInput
                        className=" w-full"
                        label={t('form.email')}
                        placeholder={t('form.email')}
                        type="email"
                        required
                      />
                    </GridCol>
                  </Grid>
                  <Grid gutter="md">
                    <GridCol span={{ base: 12, md: 6 }}>
                      <TextInput
                        className=" w-full"
                        label={t('form.phone')}
                        placeholder={t('form.phone')}
                        type="tel"
                        required
                      />
                    </GridCol>
                    <GridCol span={{ base: 12, md: 6 }}>
                      <Select
                        className=" w-full"
                        label={t('form.services')}
                        placeholder={t('form.Selectservices')}
                        data={['Tour du lịch', 'Visa', 'Vé máy bay', 'Khách sạn']}
                      />
                    </GridCol>
                  </Grid>

                  <Textarea
                    label={t('form.message')}
                    placeholder={t('form.placeholderMessage')}
                    rows={6}
                    required
                  />
                  <Button type="submit" color="#2badee" className="inline-block max-w-3xs py-10">
                    {t('form.submit')}
                  </Button>
                </Stack>
              </Paper>
            </GridCol>
          </Grid>
      </Container>
      <Paper p={0} withBorder mt="xl">
        <Box style={{ position: 'relative', width: '100%', height: 450 }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3835.856168469448!2d108.24408931527652!3d16.014127643806076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x314219c7be729a51%3A0xd7a6b3c3f8e2a8a5!2zNTggSG_DoGkgVGhhbmgsIE3hu7kgQW4sIE5nxaksIEjDoG5nIFPGoW4sIMSQw6AgTuG6tW5nLCBWaWV0bmFt!5e0!3m2!1sen!2s!4v1639123456789!5m2!1sen!2s"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location"
          />
        </Box>
      </Paper>
    </Box>
  );
}
