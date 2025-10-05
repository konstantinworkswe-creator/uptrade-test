import { Table as MantineTable, type TableProps } from '@mantine/core';
import React, { type ReactNode } from 'react';
import { cn } from '../../lib';
import styles from './Table.module.css';

interface CustomTableProps extends TableProps {
  className?: string;
  variant?: 'fixed' | 'auto';
  responsive?: boolean;
  children: ReactNode;
}

const TableComponent = ({ 
  className, 
  variant = 'auto',
  responsive = true,
  ...props 
}: CustomTableProps) => {
  const tableElement = (
    <MantineTable
      className={cn(
        styles.table,
        variant === 'fixed' ? styles.tableFixed : styles.tableAuto,
        className
      )}
      {...props}
    />
  );

  if (responsive) {
    return (
      <div className={styles.tableWrapper}>
        {tableElement}
      </div>
    );
  }

  return tableElement;
};

interface ThProps extends React.ComponentProps<typeof MantineTable.Th> {
  className?: string;
}

interface TdProps extends React.ComponentProps<typeof MantineTable.Td> {
  className?: string;
}

const Th = ({ className, ...props }: ThProps) => (
  <MantineTable.Th className={cn(className)} {...props} />
);

const Td = ({ className, ...props }: TdProps) => (
  <MantineTable.Td className={cn(className)} {...props} />
);

export const Table = Object.assign(TableComponent, {
  Thead: MantineTable.Thead,
  Tbody: MantineTable.Tbody,
  Tr: MantineTable.Tr,
  Th,
  Td,
  styles,
});
