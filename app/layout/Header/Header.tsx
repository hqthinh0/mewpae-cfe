'use client';

import { Box } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { HeaderTopBar } from './HeaderTopBar';
import { HeaderDesktop } from './HeaderDesktop';
import { HeaderMobile } from './HeaderMobile';

export function Header() {
  const [mobileMenuOpened, { toggle: toggleMobileMenu, close: closeMobileMenu }] =
    useDisclosure(false);

  return (
    <Box
      component="header"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '1px solid #38b0ef',
        backgroundColor: 'white',
      }}
    >
      <HeaderTopBar />
      <HeaderDesktop mobileMenuOpened={mobileMenuOpened} toggleMobileMenu={toggleMobileMenu} />
      <HeaderMobile mobileMenuOpened={mobileMenuOpened} closeMobileMenu={closeMobileMenu} />
    </Box>
  );
}
