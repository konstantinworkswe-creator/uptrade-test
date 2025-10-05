import { Pagination as MantinePagination, type PaginationProps } from '@mantine/core';
import { cn } from '../../lib';
import styles from './Pagination.module.css';

interface CustomPaginationProps extends PaginationProps {
  className?: string;
}

export const Pagination = ({ className, ...props }: CustomPaginationProps) => {
  return (
    <MantinePagination
      className={cn(styles.pagination, className)}
      {...props}
    />
  );
};
