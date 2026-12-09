import React, { ReactNode, useEffect } from 'react';

import clsx from 'clsx';

import styles from './Main.module.css';
import { Footer } from '../components/Footer';
import { NavigationBar } from '../components/NavigationBar';
import { useDarkMode } from '../utils/useDarkMode';

type IMainProps = {
  meta?: ReactNode;
  children: ReactNode;
  /** The header becomes this color and the text is white */
  caseColor?: string;
};

const Main = ({ caseColor, meta, children }: IMainProps) => {
  const [darkMode, setDarkMode] = useDarkMode();

  useEffect(() => {
    if (darkMode) {
      document.body.setAttribute('data-theme', 'dark');
    } else {
      document.body.removeAttribute('data-theme');
    }
  }, [darkMode]);

  return (
    <div
      className={clsx(styles.appWrapper, caseColor && styles.casePage)}
      style={caseColor ? ({ '--case-color': caseColor } as React.CSSProperties) : undefined}
    >
      {meta}
      <NavigationBar />
      <main className={styles.content}>{children}</main>
      <Footer toggleDarkMode={() => setDarkMode(!darkMode)} />
    </div>
  );
};

export { Main };
